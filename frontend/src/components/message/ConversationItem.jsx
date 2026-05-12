import Avatar from '../ui/Avatar';
import { formatDate } from '../../utils/formatDate';

const ConversationItem = ({ conversation, isActive, onClick }) => {
  const other = conversation.otherUser;
  const last = conversation.lastMessage;

  const lastText = last
    ? last.imageUrl && !last.content
      ? '📷 Photo'
      : last.content
    : 'No messages yet';

  return (
    <div
      className={`conv-item ${isActive ? 'active' : ''}`}
      onClick={() => onClick(conversation)}
    >
      <Avatar
        src={other?.profile?.avatarUrl}
        alt={other?.username}
        size="md"
      />
      <div className="conv-item-info">
        <div className="conv-item-name">
          {other?.profile?.displayName || other?.username}
        </div>
        <div className="conv-item-last">{lastText}</div>
      </div>
      {last && (
        <span className="conv-item-time">
          {formatDate(last.createdAt)}
        </span>
      )}
    </div>
  );
};

export default ConversationItem;