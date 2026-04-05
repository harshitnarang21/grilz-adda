// import { createClient } from '@supabase/supabase-js';
// const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_KEY!);

// Memory store mock. In production, persists to Supabase 'conversations' table.
const store: Record<string, { role: string, content: string }[]> = {};

export async function getConversation(phone: string) {
  if (!store[phone]) store[phone] = [];
  return store[phone].slice(-10); // Keep last 10 messages for context
}

export async function saveConversation(phone: string, messages: { role: string, content: string }[]) {
  store[phone] = messages;
  
  // Example Supabase save
  // await supabase.from('conversations').upsert({ phone_number: phone, messages_json: JSON.stringify(messages) });
}

export async function recordLead(phone: string, intent: string) {
  console.log('Lead recorded:', phone, intent);
  // await supabase.from('leads').insert({ phone, source: 'whatsapp', name: 'Unknown', bot_id: '...' });
}
