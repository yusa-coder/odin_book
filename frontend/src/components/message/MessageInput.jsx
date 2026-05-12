import { useState, useRef } from 'react';
import Avatar from '../ui/Avatar';
import { useAuth } from '../../context/AuthContext';

const MessageInput = ({ onSend }) => {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const [imageBase64, setImageBase64] = useState(null);
  const [sending, setSending] = useState(false);
  const fileRef = useRef(null);

  const handleImageSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) return;
    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result);
      setImageBase64(reader.result);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSend = async () => {
    if (!content.trim() && !imageBase64) return;
    setSending(true);
    try {
      await onSend(content.trim(), imageBase64);
      setContent('');
      setImagePreview(null);
      setImageBase64(null);
    } catch (_) {}
    finally { setSending(false); }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={{
      borderTop: '1px solid var(--color-border-subtle)',
      padding: 'var(--space-4)',
      flexShrink: 0,
      background: 'var(--color-bg-card)',
    }}>
      {imagePreview && (
        <div style={{ position: 'relative', marginBottom: 'var(--space-3)', display: 'inline-block' }}>
          <img src={imagePreview} alt="Preview" style={{ maxHeight: '120px', borderRadius: '8px', display: 'block' }} />
          <button
            onClick={() => { setImagePreview(null); setImageBase64(null); }}
            style={{ position: 'absolute', top: 4, right: 4, background: 'rgba(0,0,0,0.7)', color: '#fff', border: 'none', borderRadius: '50%', width: 22, height: 22, cursor: 'pointer', fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >✕</button>
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
        <Avatar src={user?.profile?.avatarUrl} alt={user?.username} size="sm" />

        <button
          onClick={() => fileRef.current?.click()}
          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem', color: 'var(--color-text-muted)', padding: '4px', borderRadius: '6px', transition: 'color 150ms', flexShrink: 0 }}
          title="Send photo"
          type="button"
        >
          🖼
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={handleImageSelect}
          style={{ display: 'none' }}
        />

        <input
          type="text"
          placeholder="Type a message… (Enter to send)"
          value={content}
          onChange={e => setContent(e.target.value)}
          onKeyDown={handleKey}
          style={{
            flex: 1,
            background: 'var(--color-bg-elevated)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-full)',
            color: 'var(--color-text)',
            fontSize: 'var(--text-sm)',
            padding: '0.5rem 1rem',
            outline: 'none',
            fontFamily: 'inherit',
            transition: 'border-color 150ms',
          }}
          onFocus={e => e.target.style.borderColor = 'var(--color-accent)'}
          onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
        />

        <button
          onClick={handleSend}
          disabled={sending || (!content.trim() && !imageBase64)}
          style={{
            background: 'var(--color-accent)',
            border: 'none',
            borderRadius: 'var(--radius-sm)',
            color: '#0f0e0c',
            fontWeight: 700,
            fontSize: 'var(--text-sm)',
            padding: '0.5rem 1.1rem',
            cursor: 'pointer',
            fontFamily: 'inherit',
            transition: 'background 150ms',
            flexShrink: 0,
            opacity: sending || (!content.trim() && !imageBase64) ? 0.5 : 1,
          }}
        >
          {sending ? '…' : 'Send'}
        </button>
      </div>
    </div>
  );
};

export default MessageInput;