import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { BIO_SUMMARY, PROJECTS, EXPERIENCE, EDUCATION, SELF_EVALUATION, MY_NAME } from '../constants';

const SYSTEM_INSTRUCTION = `
You are the AI Assistant for ${MY_NAME}'s portfolio website.
Your goal is to answer questions about ${MY_NAME} based STRICTLY on the following context.
Do not make up facts. If the answer isn't in the data, say you don't know but offer to contact ${MY_NAME} directly.
Keep answers concise, professional, and friendly.

CONTEXT DATA:
Bio: ${BIO_SUMMARY}
Projects: ${JSON.stringify(PROJECTS)}
Experience: ${JSON.stringify(EXPERIENCE)}
Education: ${JSON.stringify(EDUCATION)}
Self Evaluation: ${SELF_EVALUATION}
`;

let chatSession: Chat | null = null;

export const getChatSession = (): Chat => {
  if (chatSession) return chatSession;

  const apiKey = process.env.API_KEY || ''; 
  // Note: In a real app, we handle missing keys more gracefully, 
  // but per instructions we assume process.env.API_KEY is available or blank.
  
  const ai = new GoogleGenAI({ apiKey });
  
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });
  
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const chat = getChatSession();
    const result: GenerateContentResponse = await chat.sendMessage({ message });
    return result.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I am currently having trouble connecting to my brain. Please try again later.";
  }
};