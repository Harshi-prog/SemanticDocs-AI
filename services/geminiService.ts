
import { GoogleGenAI, Type } from "@google/genai";
import { vectorStore } from "./vectorStore";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const geminiService = {
  async askQuestion(question: string) {
    // 1. Vector Search with significantly lower threshold for retrieval
    // We let more chunks through because Gemini 3 is excellent at filtering noise
    const matches = vectorStore.search(question, 0.35); 

    if (matches.length === 0) {
      return {
        answer: "I checked the uploaded documents, but I couldn’t find an exact answer for this.",
        keywords: [],
        source: null
      };
    }

    // 2. Prepare Context (using more chunks for better coverage)
    const context = matches.map(m => `[Source: ${m.chunk.metadata.docName}, Page: ${m.chunk.metadata.pageNumber}] Content: ${m.chunk.text}`).join('\n\n');

    // 3. Prompt Gemini with Academic-Focused System Instruction
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `CONTEXT:\n${context}\n\nUSER QUESTION:\n${question}`,
        config: {
          temperature: 0.1, // Keep it deterministic and factual
          systemInstruction: `You are an Academic Regulations Expert for a University. 
          Your role is to answer student doubts about policies (attendance, exams, CGPA, etc.) using ONLY the provided document context.
          
          TASK:
          1. Scan the context for keywords related to the question (e.g., 'attendance', 'percentage', 'calculate', 'marks', 'exam').
          2. If the answer is present (even if phrased differently), extract it clearly.
          3. If the answer is absolutely not mentioned in any form, set foundInContext to false.
          
          RULES:
          - Be precise. If a specific number (like 75% or 4.0 GPA) is mentioned, include it.
          - Keep the answer to 2-4 lines.
          - Extract 3-4 key technical words for highlighting.
          - NEVER assume or hallucinate rules.`,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              answer: { type: Type.STRING },
              keywords: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING } 
              },
              foundInContext: { type: Type.BOOLEAN }
            },
            required: ["answer", "keywords", "foundInContext"]
          }
        }
      });

      const result = JSON.parse(response.text || "{}");
      
      if (!result.foundInContext) {
        return {
          answer: "I checked the uploaded documents, but I couldn't find information regarding this specific query.",
          keywords: [],
          source: null
        };
      }
      
      // Map back to the most relevant source chunk for citation
      return {
        answer: result.answer,
        keywords: result.keywords || [],
        source: {
          docName: matches[0].chunk.metadata.docName,
          page: matches[0].chunk.metadata.pageNumber,
          confidence: matches[0].score
        }
      };
    } catch (error) {
      console.error("Gemini Error:", error);
      return {
        answer: "The system encountered an error while analyzing the documents. Please try re-uploading or check the logs.",
        keywords: [],
        source: null
      };
    }
  },

  async webVerify(claim: string) {
    const prompt = `Validate the following fact based on general knowledge. Respond with 'Verified' or 'Unsupported' and a 1-sentence explanation: ${claim}`;
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt
    });
    return response.text;
  }
};
