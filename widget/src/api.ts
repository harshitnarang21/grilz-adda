const API_BASE = (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000') + '/api';

export const sendMessage = async (botId: string, messages: {role: string, content: string}[]) => {
  const res = await fetch(`${API_BASE}/chat/${botId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages })
  });
  if (!res.ok) throw new Error('API Error');
  
  // We assume a simple JSON or text response for the widget client right now
  const json = await res.json();
  return json.reply || json.text;
};

export const captureLead = async (botId: string, phone: string, name: string) => {
  const res = await fetch(`${API_BASE}/leads/capture`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ botId, phone, name })
  });
  return res.json();
};
