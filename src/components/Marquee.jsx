import { showcase as books } from '../data/books.js';

export const Covers = ({ list = books }) => list.map((b) => <img key={b.id} src={b.cover} alt="" />);

const Group = ({ children }) => <>{children}</>;

// uzluksiz oqadigan lenta; mazmun ikki marta qo‘yiladi
export default function Marquee({ reverse, children }) {
  return (
    <span className={`mq${reverse ? ' r' : ''}`} aria-hidden="true">
      <span>
        <Group>{children}</Group>
        <Group>{children}</Group>
      </span>
    </span>
  );
}
