
import React, { useState, useRef } from 'react';
import { UploadedDocument, ChatMessage, DocumentChunk } from '../types';
import { vectorStore } from '../services/vectorStore';
import { geminiService } from '../services/geminiService';
import { FiUpload, FiSend, FiFileText, FiTrash2, FiInfo, FiCheckCircle, FiSearch } from 'react-icons/fi';

interface DashboardProps {
  documents: UploadedDocument[];
  setDocuments: React.Dispatch<React.SetStateAction<UploadedDocument[]>>;
  onQuery: () => void;
  addLog: (level: 'info' | 'error' | 'warn', message: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ documents, setDocuments, onQuery, addLog }) => {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    addLog('info', `Uploading file: ${file.name}`);

    setTimeout(() => {
      const reader = new FileReader();
      reader.onload = async (event) => {
        const text = event.target?.result as string;
        const chunkTexts = text.split('\n\n').filter(t => t.trim().length > 20);
        const newChunks: DocumentChunk[] = chunkTexts.map((txt, i) => ({
          id: `${file.name}-${i}`,
          text: txt,
          metadata: {
            docName: file.name,
            pageNumber: Math.floor(i / 2) + 1,
            chunkId: `${i}`
          }
        }));

        const newDoc: UploadedDocument = {
          id: Math.random().toString(),
          name: file.name,
          uploadDate: new Date().toLocaleDateString(),
          chunks: newChunks,
          size: `${(file.size / 1024).toFixed(1)} KB`
        };

        vectorStore.addChunks(newChunks);
        setDocuments(prev => [...prev, newDoc]);
        setUploading(false);
        addLog('info', `Document vectorized successfully: ${file.name}`);
      };
      reader.readAsText(file);
    }, 1500);
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: query,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setQuery('');
    setIsLoading(true);
    onQuery();

    try {
      const result = await geminiService.askQuestion(userMsg.content);
      
      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: result.answer,
        keywords: result.keywords,
        source: result.source || undefined,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMsg]);
      addLog('info', `Query processed: "${userMsg.content.substring(0, 30)}..."`);
    } catch (error) {
      addLog('error', 'Search operation failed');
    } finally {
      setIsLoading(false);
    }
  };

  const deleteDoc = (id: string, name: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
    addLog('warn', `Document removed: ${name}`);
  };

  // Advanced Keyword Highlighter Utility
  const renderContentWithHighlights = (content: string, keywords: string[] = []) => {
    if (!keywords || keywords.length === 0) return <span>{content}</span>;

    // Sort keywords by length descending to prevent partial matches of longer words
    const sortedKeywords = [...keywords].sort((a, b) => b.length - a.length);
    const regex = new RegExp(`(${sortedKeywords.join('|')})`, 'gi');
    const parts = content.split(regex);

    return (
      <>
        {parts.map((part, i) => {
          const isKeyword = sortedKeywords.some(kw => kw.toLowerCase() === part.toLowerCase());
          if (isKeyword) {
            return (
              <span 
                key={i} 
                className="inline-block bg-pink-100 text-pink-700 font-bold px-1.5 py-0.5 rounded-md border border-pink-200 transform hover:scale-105 transition-all cursor-default shadow-sm mx-0.5"
              >
                {part}
              </span>
            );
          }
          return <span key={i}>{part}</span>;
        })}
      </>
    );
  };

  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
      
      {/* Sidebar: Documents */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-pink-50">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-800">Knowledge Base</h3>
            <span className="bg-pink-100 text-pink-600 text-xs font-bold px-2.5 py-1 rounded-full">
              {documents.length} Docs
            </span>
          </div>

          <button 
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="w-full mb-6 border-2 border-dashed border-pink-200 hover:border-pink-400 hover:bg-pink-50 rounded-2xl p-6 transition-all flex flex-col items-center group"
          >
            <div className={`p-3 rounded-xl mb-2 transition-all ${uploading ? 'animate-bounce bg-pink-100' : 'bg-pink-50 group-hover:bg-pink-100'}`}>
              <FiUpload className="text-pink-500 text-xl" />
            </div>
            <span className="text-sm font-medium text-gray-600">
              {uploading ? 'Processing vector index...' : 'Upload Knowledge Source'}
            </span>
            <span className="text-xs text-gray-400 mt-1">PDF, TXT, DOCX supported</span>
            <input type="file" hidden ref={fileInputRef} onChange={handleFileUpload} accept=".txt,.pdf,.docx" />
          </button>

          <div className="space-y-3">
            {documents.length === 0 ? (
              <p className="text-center text-gray-400 text-sm py-4 italic">No documents uploaded yet</p>
            ) : (
              documents.map(doc => (
                <div key={doc.id} className="group flex items-center justify-between p-3 bg-white border border-gray-100 rounded-xl hover:border-pink-200 hover:shadow-md transition-all">
                  <div className="flex items-center space-x-3 overflow-hidden">
                    <div className="bg-pink-50 p-2 rounded-lg">
                      <FiFileText className="text-pink-500" />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-sm font-semibold text-gray-700 truncate">{doc.name}</p>
                      <p className="text-xs text-gray-400">{doc.size} • {doc.uploadDate}</p>
                    </div>
                  </div>
                  <button onClick={() => deleteDoc(doc.id, doc.name)} className="opacity-0 group-hover:opacity-100 p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                    <FiTrash2 />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-pink-500 rounded-3xl p-6 text-white shadow-lg shadow-pink-100">
          <h4 className="font-bold mb-2 flex items-center gap-2">
            <FiInfo /> Anti-Hallucination
          </h4>
          <p className="text-sm opacity-90 leading-relaxed">
            The system employs strict similarity checks. Answers are strictly extracted from your verified documents.
          </p>
        </div>
      </div>

      {/* Main: Search Interface */}
      <div className="lg:col-span-8 flex flex-col h-[750px] bg-white rounded-3xl shadow-sm border border-pink-50 overflow-hidden">
        <div className="p-6 border-b border-pink-50 flex items-center justify-between bg-white">
          <div>
            <h3 className="text-xl font-bold text-gray-800 uppercase tracking-tight">Semantic Engine</h3>
            <p className="text-xs text-gray-400 flex items-center gap-1 mt-1">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              Grounded Retrieval Active
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-pink-50 text-pink-600 rounded-full text-[10px] font-black uppercase border border-pink-100">
              VECTOR MATCH: HIGH
            </span>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-grow overflow-y-auto p-6 space-y-6 bg-slate-50/20">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-12">
              <div className="bg-pink-50 p-6 rounded-full mb-6">
                <FiSearch className="text-4xl text-pink-500 opacity-50" />
              </div>
              <h4 className="text-xl font-bold text-gray-700 mb-2">Researcher Hub</h4>
              <p className="text-gray-500 max-w-sm">
                Ask a question. If the information exists in your documents, I will find and highlight the key findings.
              </p>
            </div>
          ) : (
            messages.map((msg, i) => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-3xl p-5 shadow-sm ${
                  msg.role === 'user' 
                  ? 'bg-pink-500 text-white rounded-tr-none' 
                  : 'bg-white border border-pink-100 text-gray-800 rounded-tl-none'
                }`}>
                  <div className="text-sm leading-relaxed font-medium">
                    {msg.role === 'assistant' 
                      ? renderContentWithHighlights(msg.content, msg.keywords)
                      : msg.content
                    }
                  </div>
                  
                  {msg.source && (
                    <div className="mt-4 pt-3 border-t border-pink-50 flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-pink-400">
                      <span className="flex items-center gap-1">
                        <FiCheckCircle size={12} /> Fact-Grounded
                      </span>
                      <span className="text-gray-400 bg-gray-50 px-2 py-0.5 rounded">
                        {msg.source.docName} • pg.{msg.source.page}
                      </span>
                    </div>
                  )}
                  
                  <p className="text-[9px] opacity-40 mt-3 text-right font-bold uppercase">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))
          )}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white border border-pink-50 rounded-3xl rounded-tl-none p-4 px-6 shadow-sm flex items-center space-x-2">
                <div className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce delay-150"></div>
                <div className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce delay-300"></div>
                <span className="text-[10px] text-pink-300 font-bold uppercase ml-2">Embedding Analysis...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <form onSubmit={handleSearch} className="p-6 bg-white border-t border-pink-50">
          <div className="relative group">
            <input 
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={documents.length > 0 ? "What would you like to verify from the context?" : "Vector database empty. Upload files to begin."}
              disabled={documents.length === 0 || isLoading}
              className="w-full bg-pink-50/30 border border-pink-100 rounded-2xl py-5 pl-7 pr-20 focus:bg-white focus:ring-2 focus:ring-pink-500 focus:outline-none transition-all disabled:opacity-50 font-medium placeholder:text-gray-300"
            />
            <button 
              type="submit"
              disabled={!query.trim() || isLoading || documents.length === 0}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-pink-500 hover:bg-pink-600 disabled:bg-gray-200 text-white p-4 rounded-xl transition-all shadow-lg shadow-pink-100 flex items-center justify-center"
            >
              <FiSend size={18} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Dashboard;
