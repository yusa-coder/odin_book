import { useAuth } from '../../context/AuthContext';
import Avatar from '../ui/Avatar';
import { formatDate } from '../../utils/formatDate';
import './MessageBubble.css';

const MessageBubble = ({ message, showAvatar, showName, onDelete }) => {
  const { user } = useAuth();
  const isMe = message.senderId === user?.id;

  return (
    <div className={`msg-bubble-wrap ${isMe ? 'mine' : ''}`}>
      {/* Left avatar placeholder for alignment */}
      {!isMe && (
        <div style={{ width: 32, flexShrink: 0, alignSelf: 'flex-end' }}>
          {showAvatar && (
            <Avatar
              src={message.sender?.profile?.avatarUrl}
              alt={message.sender?.username}
              size="sm"
            />
          )}
        </div>
      )}

      <div className="msg-bubble" style={{ maxWidth: '65%' }}>
        {/* Sender name — only first in group, only for received messages */}
        {!isMe && showName && (
          <span style={{
            fontSize: '0.68rem',
            fontWeight: 600,
            color: 'var(--color-accent)',
            paddingLeft: '4px',
            marginBottom: '2px',
            display: 'block',
          }}>
            {message.sender?.profile?.displayName || message.sender?.username}
          </span>
        )}

        {message.imageUrl && (
          <img
            src={message.imageUrl}
            alt="Message"
            className="msg-bubble-image"
            onClick={() => window.open(message.imageUrl, '_blank')}
          />
        )}

        {message.content && (
          <div className="msg-bubble-content">
            {message.content}
          </div>
        )}

        <div className="msg-bubble-meta">
          <span className="msg-bubble-time">{formatDate(message.createdAt)}</span>
          {isMe && (
            <button
              className="msg-delete-btn"
              onClick={() => onDelete(message.id)}
            >
              Delete
            </button>
          )}
        </div>
      </div>

      {/* Right spacer for received messages alignment */}
      {!isMe && <div style={{ width: 32, flexShrink: 0 }} />}
    </div>
  );
};

export default MessageBubble;