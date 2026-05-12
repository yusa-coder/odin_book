import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useMessages } from '../hooks/useMessages';
import { useUsers } from '../hooks/useUsers';
import { useAuth } from '../context/AuthContext';
import ConversationList from '../components/message/ConversationList';
import MessageThread from '../components/message/MessageThread';
import Avatar from '../components/ui/Avatar';
import Spinner from '../components/ui/Spinner';
import Navbar from '../components/layout/Navbar';
import './MessagesPage.css';

const MessagesPage = () => {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const [showNewMsg, setShowNewMsg] = useState(false);
  const [userSearch, setUserSearch] = useState('');

  const {
    conversations, messages, activeConversation,
    loading, msgLoading,
    fetchConversations, openConversation, selectConversation,
    sendMessage, deleteMessage, clearConversation, deleteConversation,
    pollMessages,
  } = useMessages();

  const { users, fetchUsers } = useUsers();

  // Load everything on mount
  useEffect(() => {
    fetchConversations();
    fetchUsers(); // load users immediately so search works
  }, [fetchConversations, fetchUsers]);

  // Poll messages every 3s
  useEffect(() => {
    const interval = setInterval(() => {
      pollMessages();
    }, 3000);
    return () => clearInterval(interval);
  }, [pollMessages]);

  // Poll conversations every 5s
  useEffect(() => {
    const interval = setInterval(() => {
      fetchConversations();
    }, 5000);
    return () => clearInterval(interval);
  }, [fetchConversations]);

  // Auto-open from URL param
  useEffect(() => {
    const withUserId = searchParams.get('with');
    if (withUserId && withUserId !== user?.id) {
      openConversation(withUserId);
    }
  }, []);

  const handleNewMessage = () => {
    setShowNewMsg(true);
    setUserSearch('');
  };

  const handleSelectUser = async (userId) => {
    setShowNewMsg(false);
    setUserSearch('');
    await openConversation(userId);
  };

  const handleClear = async () => {
    if (!activeConversation) return;
    if (!window.confirm('Clear all messages in this conversation?')) return;
    await clearConversation(activeConversation.id);
  };

  const handleDelete = async () => {
    if (!activeConversation) return;
    if (!window.confirm('Delete this entire conversation?')) return;
    await deleteConversation(activeConversation.id);
  };

  // Filter out self + apply search
  const filteredUsers = users.filter(u => {
    if (u.id === user?.id) return false;
    if (!userSearch.trim()) return true;
    const name = (u.profile?.displayName || u.username || '').toLowerCase();
    const handle = (u.username || '').toLowerCase();
    const q = userSearch.toLowerCase();
    return name.includes(q) || handle.includes(q);
  });

  return (
    <div className="messages-page">
      <Navbar />
      <div className="messages-layout">

        {/* Left sidebar — conversations */}
        <div className="messages-sidebar">
          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
              <Spinner />
            </div>
          ) : (
            <ConversationList
              conversations={conversations}
              activeId={activeConversation?.id}
              onSelect={selectConversation}
              onNewMessage={handleNewMessage}
            />
          )}
        </div>

        {/* Right — message thread */}
        <div className="messages-thread">
          <MessageThread
            conversation={activeConversation}
            messages={messages}
            loading={msgLoading}
            onSend={sendMessage}
            onDeleteMessage={deleteMessage}
            onClear={handleClear}
            onDeleteConversation={handleDelete}
          />
        </div>
      </div>

      {/* New message modal */}
      {showNewMsg && (
        <div
          className="new-msg-overlay"
          onClick={e => { if (e.target === e.currentTarget) setShowNewMsg(false); }}
        >
          <div className="new-msg-modal">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
              <span className="new-msg-title">New Message</span>
              <button
                onClick={() => { setShowNewMsg(false); setUserSearch(''); }}
                style={{ background: 'none', border: 'none', color: 'var(--color-text-muted)', cursor: 'pointer', fontSize: '1.1rem' }}
              >✕</button>
            </div>

            <input
              placeholder="Search by name or @username…"
              value={userSearch}
              onChange={e => setUserSearch(e.target.value)}
              autoFocus
              style={{
                background: 'var(--color-bg-elevated)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-full)',
                color: 'var(--color-text)',
                fontSize: 'var(--text-sm)',
                padding: '0.5rem 1rem',
                outline: 'none',
                fontFamily: 'inherit',
                width: '100%',
              }}
              onFocus={e => e.target.style.borderColor = 'var(--color-accent)'}
              onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
            />

            <div style={{
              maxHeight: '320px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
              marginTop: '4px',
            }}>
              {filteredUsers.length === 0 ? (
                <p style={{
                  textAlign: 'center',
                  color: 'var(--color-text-muted)',
                  fontSize: 'var(--text-sm)',
                  padding: 'var(--space-4)',
                }}>
                  {userSearch ? `No users found for "${userSearch}"` : 'No users available'}
                </p>
              ) : (
                filteredUsers.map(u => (
                  <div
                    key={u.id}
                    className="new-msg-user"
                    onClick={() => handleSelectUser(u.id)}
                  >
                    <Avatar src={u.profile?.avatarUrl} alt={u.username} size="md" />
                    <div>
                      <div className="new-msg-name">
                        {u.profile?.displayName || u.username}
                      </div>
                      <div className="new-msg-handle">@{u.username}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MessagesPage;