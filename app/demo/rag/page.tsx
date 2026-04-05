"use client";

import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { UploadCloud, FileText, Loader2, Send } from 'lucide-react';

export default function DocumentRagDemo() {
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isReady, setIsReady] = useState(false);
  
  const [query, setQuery] = useState('');
  const [isQuerying, setIsQuerying] = useState(false);
  const [messages, setMessages] = useState<{role:'user'|'assistant', content: string, citations?: string[]}[]>([]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setIsUploading(true);
    const fd = new FormData();
    fd.append('file', file);
    fd.append('botId', 'demo-bot-id');

    try {
      const res = await fetch('/api/documents/upload', { method: 'POST', body: fd });
      if (res.ok) {
        setIsReady(true);
      } else {
        alert('Upload failed');
      }
    } catch (e) {
      console.error(e);
      alert('Upload error');
    } finally {
      setIsUploading(false);
    }
  };

  const handleQuery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || isQuerying) return;
    
    const userQ = query.trim();
    setQuery('');
    setMessages(prev => [...prev, { role: 'user', content: userQ }]);
    setIsQuerying(true);

    try {
      const res = await fetch('/api/documents/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: userQ, botId: 'demo-bot-id' })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: data.answer || 'Something went wrong',
        citations: data.citations 
      }]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsQuerying(false);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8 bg-background flex flex-col justify-center items-center">
      <div className="w-full max-w-5xl mb-8">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-400">Document AI</h1>
        <p className="text-text-muted mt-2">Upload policies, manuals, and reports. Get instant answers with exact citations.</p>
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 h-[600px]">
        {/* Upload Side */}
        <Card className="h-full flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><UploadCloud className="text-primary"/> Knowledge Base</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col p-6 pt-0">
            <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-border rounded-lg bg-surface/30">
              {!file ? (
                <>
                  <FileText className="h-16 w-16 text-text-muted/50 mb-4" />
                  <p className="text-text-muted mb-4 text-center">Drag & drop your PDF here<br/>or click to browse</p>
                  <input type="file" ref={fileInputRef} className="hidden" accept=".pdf" onChange={handleFileChange} />
                  <Button variant="outline" onClick={() => fileInputRef.current?.click()}>Select PDF</Button>
                </>
              ) : (
                <div className="text-center">
                  <FileText className="h-16 w-16 text-primary mb-4 mx-auto" />
                  <p className="font-semibold mb-4 text-lg">{file.name}</p>
                  {!isReady && (
                    <Button variant="gradient" onClick={handleUpload} disabled={isUploading} className="px-8">
                      {isUploading ? <><Loader2 className="animate-spin mr-2 h-4 w-4"/> Processing...</> : 'Analyze & Embed'}
                    </Button>
                  )}
                  {isReady && <p className="text-accent font-medium mt-2 flex items-center justify-center gap-2">✅ Vectorized & Ready</p>}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Chat Side */}
        <Card className="h-full flex flex-col transition-all duration-300" style={{ opacity: isReady ? 1 : 0.4 }}>
          <CardHeader>
            <CardTitle>Q&A Chat</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col min-h-0">
             <div className="flex-1 bg-surface/30 rounded-lg p-4 overflow-y-auto space-y-4 mb-4 border border-border scroll-smooth">
                {messages.length === 0 && (
                  <div className="h-full flex items-center justify-center text-text-muted text-sm px-8 text-center italic">
                    Upload a document and ask questions to see semantic search and generative AI in action.
                  </div>
                )}
                {messages.map((m, i) => (
                  <div key={i} className={`p-4 rounded-xl flex flex-col max-w-[85%] ${m.role === 'user' ? 'bg-primary text-white self-end ml-auto' : 'bg-surface border border-border shadow-md self-start'}`}>
                    <p className="text-sm whitespace-pre-wrap">{m.content}</p>
                    {m.citations && m.citations.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-white/10">
                        <div className="text-xs text-text-muted font-mono bg-background/50 rounded p-2">
                          <span className="text-purple-400 mr-2">Citation:</span> 
                          {m.citations.join(', ')}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                {isQuerying && <div className="text-xs text-text-muted animate-pulse italic pl-2 border-l-2 border-primary">Retrieving context and generating response...</div>}
             </div>
             <form onSubmit={handleQuery} className="flex gap-2 shrink-0">
                <input 
                  disabled={!isReady || isQuerying}
                  value={query} onChange={e => setQuery(e.target.value)}
                  className="flex-1 bg-background border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm shadow-inner transition-all disabled:opacity-50"
                  placeholder="Ask a question..."
                />
                <Button type="submit" disabled={!isReady || isQuerying || !query.trim()} className="px-4 h-auto" variant="gradient">
                  <Send className="h-5 w-5" />
                </Button>
             </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
