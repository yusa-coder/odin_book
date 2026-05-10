// components/ui/Input.jsx
import './ui.css';

const Input = ({
  label,
  hint,
  error,
  type = 'text',
  textarea = false,
  className = '',
  ...props
}) => {
  const Tag = textarea ? 'textarea' : 'input';
  return (
    <div className="input-wrap">
      {label && <label className="input-label">{label}</label>}
      <Tag
        type={!textarea ? type : undefined}
        className={`input ${error ? 'input-error' : ''} ${className}`}
        {...props}
      />
      {(hint || error) && (
        <span className={`input-hint ${error ? 'error' : ''}`}>{error || hint}</span>
      )}
    </div>
  );
};

export default Input;