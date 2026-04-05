import { useState } from 'react';
import ChatWindow from './ChatWindow';

export default function Widget({ botId }: { botId: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="ns-widget-container">
      {isOpen && <ChatWindow botId={botId} onClose={() => setIsOpen(false)} />}
      
      {!isOpen && (
        <button className="ns-bubble" onClick={() => setIsOpen(true)} aria-label="Open chat">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z"/>
          </svg>
        </button>
      )}
    </div>
  );
}
