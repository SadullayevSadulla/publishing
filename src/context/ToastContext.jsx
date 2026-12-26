import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const ToastContext = createContext(() => {});
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }) {
  const [text, setText] = useState('');
  const [open, setOpen] = useState(false);
  const timer = useRef();
  const say = useCallback((message) => {
    setText(message);
    setOpen(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 3400);
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <ToastContext.Provider value={say}>
      {children}
      <div className={`toast${open ? ' on' : ''}`} role="status">
        {text}
      </div>
    </ToastContext.Provider>
  );
}
