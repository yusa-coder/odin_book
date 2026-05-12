import { useState } from 'react';
import Avatar from '../ui/Avatar';
import { formatDate } from '../../utils/formatDate';
import './ConversationList.css';

const ConversationList = ({ conversations, activeId, onSelect, onNewMessage }) => {
  const [search, setSearch] = useState('');

  const filtered = conversations.filter(c =>
    (c.otherUser?.profile?.displayName || c.otherUser?.username || '')
      .toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="conv-list">
      <div className="conv-list-header">
        <span className="conv-list-title">Messages</span>
        <button
          onClick={onNewMessage}
          style={{ background: 'var(--color-accent)', border: 'none', borderRadius: 'var(--radius-sm)', padding: '0.3rem 0.75rem', fontSize: 'var(--text-xs)', fontWeight: 600, color: '#0f0e0c', cursor: 'pointer' }}
        >
          + New
        </button>
      </div>

      <div className="conv-search">
        <input
          placeholder="Search conversations…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="conv-items">
        {filtered.length === 0 ? (
          <div className="conv-empty">
            {search ? 'No conversations found' : 'No messages yet.\nClick + New to start chatting.'}
          </div>
        ) : (
          filtered.map(conv => (
            <div
              key={conv.id}
              className={`conv-item ${activeId === conv.id ? 'active' : ''}`}
              onClick={() => onSelect(conv)}
            >
              <Avatar
                src={conv.otherUser?.profile?.avatarUrl}
                alt={conv.otherUser?.username}
                size="md"
              />
              <div className="conv-item-info">
                <div className="conv-item-name">
                  {conv.otherUser?.profile?.displayName || conv.otherUser?.username}
                </div>
                <div className="conv-item-last">
                  {conv.lastMessage?.imageUrl && !conv.lastMessage?.content
                    ? '📷 Photo'
                    : conv.lastMessage?.content || 'No messages yet'}
                </div>
              </div>
              {conv.lastMessage && (
                <span className="conv-item-time">
                  {formatDate(conv.lastMessage.createdAt)}
                </span>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ConversationList;