import { useEffect, useRef } from 'react';

// <dialog> ni React holati bilan bog‘laydi
export function useDialog(open, onClose) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return { ref, onClose, onClick: (e) => e.target === ref.current && onClose() };
}
