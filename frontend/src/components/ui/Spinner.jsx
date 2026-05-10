// components/ui/Spinner.jsx
import './ui.css';

const Spinner = ({ size = 'md', className = '' }) => (
  <span className={`spinner spinner-${size} ${className}`} role="status" aria-label="Loading" />
);

export default Spinner;