
import React from 'react';
import { FiShield, FiCpu, FiCheckCircle, FiSearch } from 'react-icons/fi';

const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto p-10 py-16 space-y-16">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-extrabold text-gray-800">About the Semantic Engine</h1>
        <p className="text-gray-500 text-lg">Ensuring academic integrity with precise, data-grounded AI.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-pink-50 hover:-translate-y-1 transition-transform">
          <div className="bg-pink-100 p-4 rounded-2xl w-fit mb-6">
            <FiSearch className="text-pink-600 text-2xl" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-3">What is Semantic Search?</h3>
          <p className="text-gray-600 leading-relaxed text-sm">
            Unlike keyword search that looks for exact word matches, semantic search understands the <strong>meaning</strong> and <strong>intent</strong> behind your query. It maps words to a high-dimensional vector space to find concepts even if different terminology is used.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-pink-50 hover:-translate-y-1 transition-transform">
          <div className="bg-pink-100 p-4 rounded-2xl w-fit mb-6">
            <FiCpu className="text-pink-600 text-2xl" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-3">Vector Database (FAISS)</h3>
          <p className="text-gray-600 leading-relaxed text-sm">
            Documents are converted into numerical embeddings and stored in a vector database. We use a local implementation of <strong>FAISS</strong> (Facebook AI Similarity Search) logic to retrieve the most relevant chunks in milliseconds.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-pink-50 hover:-translate-y-1 transition-transform">
          <div className="bg-pink-100 p-4 rounded-2xl w-fit mb-6">
            <FiShield className="text-pink-600 text-2xl" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-3">No Hallucinations</h3>
          <p className="text-gray-600 leading-relaxed text-sm">
            We solve the hallucination problem by using <strong>RAG (Retrieval-Augmented Generation)</strong>. The AI is strictly prohibited from answering using its own knowledge. It can only "re-phrase" the context we provide from your files.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-pink-50 hover:-translate-y-1 transition-transform">
          <div className="bg-pink-100 p-4 rounded-2xl w-fit mb-6">
            <FiCheckCircle className="text-pink-600 text-2xl" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-3">Source Grounding</h3>
          <p className="text-gray-600 leading-relaxed text-sm">
            Every answer includes a <strong>citation</strong>. If the system can't find a source with a similarity score above 0.75, it politely informs you that the answer isn't in your documents.
          </p>
        </div>
      </div>

      <div className="bg-pink-50 rounded-[40px] p-12 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Architecture Overview</h2>
        <div className="font-mono text-xs text-pink-600 bg-white p-8 rounded-2xl border border-pink-100 overflow-x-auto whitespace-pre">
{`[User Question] 
      ↓
[Embedding Model] → (Vector Query)
      ↓
[FAISS Database] ← (Retrieve Context)
      ↓
[Gemini Pro] → (Answer Verification)
      ↓
[Grounded Response with Citations]`}
        </div>
      </div>
    </div>
  );
};

export default About;
