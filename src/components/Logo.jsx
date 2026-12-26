import { Link } from 'react-router';
import color from '../assets/n1.svg';
import light from '../assets/n2.svg';

export default function Logo({ onDark }) {
  return (
    <Link to="/" className="logo">
      <img src={onDark ? light : color} alt="" />
      <span>
        Khwarezm
        <br />
        Publication
      </span>
    </Link>
  );
}
