import { Link } from 'react-router';
import logo from '../assets/logo.png';

export default function Logo({ onDark }) {
  return (
    <Link to="/" className={`logo${onDark ? ' on-dark' : ''}`} aria-label="Khwarezm Publication">
      <img src={logo} alt="Khwarezm Publication" />
    </Link>
  );
}
