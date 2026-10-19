import { useEffect } from 'react';

// Petit message en bas de l'écran, qui disparaît tout seul
export default function Toast({ message, onFin }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onFin, 3500);
    return () => clearTimeout(timer);
  }, [message, onFin]);

  return (
    <div className="toast-zone" role="status" aria-live="polite">
      {message && (
        <p key={message} className="toast">
          {message}
        </p>
      )}
    </div>
  );
}
