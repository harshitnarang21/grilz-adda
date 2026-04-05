import { useState, useEffect, useRef } from 'react';
import { sendMessage, captureLead } from './api';

export default function ChatWindow({ botId, onClose }: { botId: string; onClose: () => void }) {
  const [messages, setMessages] = useState<{role: 'user' | 'assistant', content: string}[]>([
    { role: 'assistant', content: 'Hi there! How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [leadCaptured, setLeadCaptured] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      // Calls the /api/chat Next.js route
      const res = await sendMessage(botId, [...messages, { role: 'user', content: userMsg }]);
      
      setMessages(prev => [...prev, { role: 'assistant', content: res }]);
      
      // Show lead form after 2 exchanges
      if (messages.length >= 3 && !leadCaptured) {
        setShowLeadForm(true);
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I am having trouble connecting right now.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const submitLead = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    await captureLead(botId, fd.get('phone') as string, fd.get('name') as string);
    setShowLeadForm(false);
    setLeadCaptured(true);
    setMessages(prev => [...prev, { role: 'assistant', content: 'Thanks! We will be in touch shortly.' }]);
  };

  return (
    <div className="ns-window">
      <div className="ns-header">
        <h3>Chat with us</h3>
        <button className="ns-close" onClick={onClose}>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>
      
      <div className="ns-messages" ref={scrollRef}>
        {messages.map((m, i) => (
          <div key={i} className={`ns-message ${m.role}`}>
            {m.content}
          </div>
        ))}
        {isLoading && <div className="ns-typing">AI is typing...</div>}
        
        {showLeadForm && !leadCaptured && (
          <div className="ns-message assistant">
            <p>Want us to follow up with more details? Drop your info 👇</p>
            <form className="ns-lead-form" onSubmit={submitLead}>
              <input name="name" placeholder="Name" required />
              <input name="phone" placeholder="Phone Number" required />
              <button type="submit">Submit</button>
            </form>
          </div>
        )}
      </div>

      <form className="ns-input-area" onSubmit={handleSend}>
        <input 
          className="ns-input" 
          value={input} 
          onChange={e => setInput(e.target.value)} 
          placeholder="Type a message..." 
        />
        <button type="submit" className="ns-send" disabled={isLoading || !input.trim()}>
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
        </button>
      </form>
    </div>
  );
}
