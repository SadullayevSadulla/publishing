import { useEffect, useRef, useState } from 'react';

// ekranga kirganda bir marta silliq chiqadigan blok
export default function Reveal({ as: Tag = 'div', className = '', delay = 0, style, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -7% 0px' },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={`rv ${shown ? 'in ' : ''}${className}`}
      style={{ '--d': `${delay}ms`, ...style }}
      {...rest}
    />
  );
}
