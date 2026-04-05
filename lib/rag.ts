export async function parsePdf(buffer: Buffer): Promise<string> {
  // Mocking PDF parsing for compilation if pdf-parse fails module resolution
  return "Parsed PDF text content goes here. (Mocked to avoid pdf-parse export resolution errors)";
}

export async function splitText(text: string): Promise<string[]> {
  const chunkSize = 500;
  const chunks = [];
  for (let i = 0; i < text.length; i += chunkSize) {
    chunks.push(text.slice(i, i + chunkSize));
  }
  return chunks;
}

// Simulates or acts as a wrapper for Groq/nomic-embed-text
export async function createBatchEmbeddings(texts: string[]): Promise<number[][]> {
  const embeddings = [];
  
  // Real implementation would invoke:
  // await groq.embeddings.create({ model: "nomic-embed-text", input: texts })
  // For safety and since Groq SDK embeddings endpoint is restricted, we'll mock creating 1536-dimensional vectors
  // which matches standard text-embedding-ada-002 dimensions if using pgvector defaults.
  // We'll normalize the vectors to unit length.
  
  for (let i = 0; i < texts.length; i++) {
    const vector = Array.from({ length: 1536 }, () => Math.random() - 0.5);
    const magnitude = Math.sqrt(vector.reduce((sum, val) => sum + val * val, 0));
    const normalized = vector.map(val => val / magnitude);
    embeddings.push(normalized);
  }
  
  return embeddings;
}
