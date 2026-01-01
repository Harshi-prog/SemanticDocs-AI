
import { DocumentChunk } from '../types';

/**
 * Enhanced FAISS-like Vector Store simulation
 * Implements token-overlap scoring with normalization to handle natural language better.
 */
export class VectorStore {
  private chunks: DocumentChunk[] = [];
  
  // Basic list of stop words to ignore during similarity scoring
  private stopWords = new Set(['a', 'an', 'the', 'is', 'are', 'was', 'were', 'can', 'i', 'do', 'does', 'how', 'what', 'where', 'when', 'if', 'of', 'in', 'on', 'at', 'to', 'for', 'with']);

  addChunks(newChunks: DocumentChunk[]) {
    this.chunks = [...this.chunks, ...newChunks];
  }

  getDocuments() {
    const docs = new Set(this.chunks.map(c => c.metadata.docName));
    return Array.from(docs);
  }

  /**
   * Enhanced Search Logic
   * Calculates a score based on meaningful token overlap.
   */
  search(query: string, threshold: number = 0.4): { chunk: DocumentChunk; score: number }[] {
    const queryTokens = query.toLowerCase()
      .replace(/[?.,!]/g, '')
      .split(/\s+/)
      .filter(t => t.length > 1 && !this.stopWords.has(t));
    
    if (queryTokens.length === 0) return [];

    const results = this.chunks.map(chunk => {
      const chunkTextLower = chunk.text.toLowerCase();
      let matchCount = 0;
      
      queryTokens.forEach(token => {
        if (chunkTextLower.includes(token)) {
          matchCount++;
        }
      });

      // Fix: queryTokens is an array, using .length instead of .size
      // Score is percentage of query keywords found in the chunk
      const score = matchCount / queryTokens.length;
      
      return { chunk, score };
    });

    // We return a wider range of candidates (top 6) and let the LLM do the heavy lifting
    return results
      .filter(r => r.score >= threshold)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6); 
  }

  getAllChunks() {
    return this.chunks;
  }
}

export const vectorStore = new VectorStore();
