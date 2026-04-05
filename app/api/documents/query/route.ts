import { NextResponse } from 'next/server';
import { createBatchEmbeddings } from '@/lib/rag';
import Groq from 'groq-sdk';
// import { createClient } from '@supabase/supabase-js';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

export async function POST(req: Request) {
  try {
    const { query, botId } = await req.json();

    if (!query) {
      return NextResponse.json({ error: 'Query is required' }, { status: 400 });
    }

    // 1. Embed query
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [queryEmbedding] = await createBatchEmbeddings([query]);

    // 2. Search Postgres pgvector (Mocked)
    // const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
    // const { data: chunks } = await supabase.rpc('match_chunks', { query_embedding: queryEmbedding, match_count: 5 });
    
    const retrievedContext = "Simulated retrieved context: The policy clearly states 26 weeks paid maternity leave. The project deadline is Q4.";

    // 3. Call Groq LLaMA 3
    const systemPrompt = `You are a helpful assistant discussing the provided document context. Answer questions strictly based on the reference context. Context: ${retrievedContext}`;

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: query }
      ],
      model: "llama3-70b-8192",
      temperature: 0.2,
      max_tokens: 1024,
    });

    return NextResponse.json({ 
      answer: chatCompletion.choices[0]?.message?.content || "No generated response", 
      citations: [
        "Simulated Source: pg 4, §2"
      ]
    });
  } catch (err: any) {
    console.error('Query error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
