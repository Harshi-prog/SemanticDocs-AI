
export interface User {
  id: string;
  username: string;
  email: string;
}

export interface DocumentChunk {
  id: string;
  text: string;
  metadata: {
    docName: string;
    pageNumber: number;
    chunkId: string;
  };
  embedding?: number[];
}

export interface UploadedDocument {
  id: string;
  name: string;
  uploadDate: string;
  chunks: DocumentChunk[];
  size: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  keywords?: string[]; // Added for keyword highlighting
  source?: {
    docName: string;
    page: number;
    confidence: number;
  };
  timestamp: Date;
}

export interface SystemLog {
  id: string;
  timestamp: string;
  level: 'info' | 'error' | 'warn';
  message: string;
}

export interface AppState {
  user: User | null;
  documents: UploadedDocument[];
  logs: SystemLog[];
  totalQueries: number;
}
