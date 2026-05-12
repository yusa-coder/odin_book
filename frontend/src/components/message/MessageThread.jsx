import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Avatar from '../ui/Avatar';
import MessageBubble from './MessageBubble';
import MessageInput from './MessageInput';
import Spinner from '../ui/Spinner';
import './MessageThread.css';

const MessageThread = ({
  conversation,
  messages,
  loading,
  onSend,
  onDeleteMessage,
  onClear,
  onDeleteConversation,
}) => {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!conversation) {
    return (
      <div className="msg-thread">
        <div className="msg-no-conv">
          <div className="msg-no-conv-icon">✉</div>
          <div className="msg-no-conv-title">Select a conversation</div>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
            or start a new one with + New
          </p>
        </div>
      </div>
    );
  }

  const other = conversation.otherUser;

  return (
    <div className="msg-thread">
      <div className="msg-thread-header">
        <Link to={`/profile/${other?.id}`} className="msg-thread-user">
          <Avatar src={other?.profile?.avatarUrl} alt={other?.username} size="md" />
          <div>
            <div className="msg-thread-name">
              {other?.profile?.displayName || other?.username}
            </div>
            <div className="msg-thread-handle">@{other?.username}</div>
          </div>
        </Link>
        <div className="msg-thread-actions">
          <button className="msg-thread-btn" onClick={onClear}>Clear chat</button>
          <button className="msg-thread-btn" onClick={onDeleteConversation}>Delete</button>
        </div>
      </div>

      {loading ? (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Spinner />
        </div>
      ) : messages.length === 0 ? (
        <div className="msg-thread-empty">
          <span className="msg-thread-empty-icon">💬</span>
          <p>No messages yet — say hello!</p>
        </div>
      ) : (
        <div className="msg-thread-messages">
          {messages.map((msg, index) => {
            const prev = messages[index - 1];
            const next = messages[index + 1];
            const isNewSender = !prev || prev.senderId !== msg.senderId;
            const isLastInGroup = !next || next.senderId !== msg.senderId;
            return (
              <MessageBubble
                key={msg.id}
                message={msg}
                showAvatar={isLastInGroup}
                showName={isNewSender}
                onDelete={(messageId) => onDeleteMessage(conversation.id, messageId)}
              />
            );
          })}
          <div ref={bottomRef} />
        </div>
      )}

      <MessageInput
        onSend={(content, imageUrl) => onSend(conversation.id, content, imageUrl)}
      />
    </div>
  );
};

export default MessageThread;