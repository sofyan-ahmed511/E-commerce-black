import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { RESUME_CONTEXT } from '../constants';

// Initialize the client strictly according to guidelines
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Helper to create a chat session
export const createChatSession = (): Chat => {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: RESUME_CONTEXT,
      temperature: 0.7,
      topK: 40,
      topP: 0.95,
    },
  });
};

// Helper to send a message
export const sendMessageToGemini = async (chat: Chat, message: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text || "I'm sorry, I couldn't process that request.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I am currently offline or experiencing heavy traffic. Please try again later.";
  }
};