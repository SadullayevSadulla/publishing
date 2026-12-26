import { useEffect } from 'react';

export const useTitle = (title) =>
  useEffect(() => {
    document.title = title ? `${title} | Khwarezm Publication` : 'Khwarezm Publication';
  }, [title]);
