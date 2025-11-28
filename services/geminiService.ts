
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { VocabCard, GrammarAnalysis, PronunciationAnalysis } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// 1. Chat Service (Streaming)
export const streamChatResponse = async (
  history: { role: string; parts: { text: string }[] }[],
  newMessage: string,
  onChunk: (text: string) => void
) => {
  const model = "gemini-2.5-flash";
  
  const chat = ai.chats.create({
    model: model,
    history: history,
    config: {
      systemInstruction: "You are a helpful, encouraging English tutor named 'Hoa Sen Bot'. You help the user practice English conversation. You should correct major mistakes gently but prioritize keeping the conversation flowing. If the user asks in Vietnamese, you can explain in Vietnamese, but try to encourage English usage.",
    },
  });

  const result = await chat.sendMessageStream({ message: newMessage });

  for await (const chunk of result) {
    if (chunk.text) {
      onChunk(chunk.text);
    }
  }
};

// 2. Vocabulary Generator Service (JSON Schema)
export const generateVocabulary = async (topic: string, count: number = 5): Promise<VocabCard[]> => {
  const model = "gemini-2.5-flash";

  const responseSchema: Schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        word: { type: Type.STRING },
        partOfSpeech: { type: Type.STRING },
        definition: { type: Type.STRING, description: "Simple English definition" },
        translation: { type: Type.STRING, description: "Vietnamese translation of the word" },
        example: { type: Type.STRING, description: "A sentence using the word" },
      },
      required: ["word", "partOfSpeech", "definition", "translation", "example"],
    },
  };

  const response = await ai.models.generateContent({
    model: model,
    contents: `Generate ${count} useful English vocabulary words related to the topic: "${topic}".`,
    config: {
      responseMimeType: "application/json",
      responseSchema: responseSchema,
    },
  });

  if (response.text) {
    return JSON.parse(response.text) as VocabCard[];
  }
  return [];
};

// 3. Grammar Checker Service (JSON Schema)
export const checkGrammar = async (text: string): Promise<GrammarAnalysis> => {
  const model = "gemini-2.5-flash";

  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      correctedText: { type: Type.STRING },
      explanation: { type: Type.STRING, description: "Explanation of grammar rules and errors fixed, in Vietnamese for better understanding." },
      errorsFound: { type: Type.BOOLEAN },
    },
    required: ["correctedText", "explanation", "errorsFound"],
  };

  const response = await ai.models.generateContent({
    model: model,
    contents: `Analyze the following English text for grammar, spelling, and natural phrasing errors: "${text}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: responseSchema,
    },
  });

  if (response.text) {
    return JSON.parse(response.text) as GrammarAnalysis;
  }
  throw new Error("Failed to analyze grammar");
};

// 4. Pronunciation Analysis Service
export const analyzePronunciation = async (targetText: string, spokenText: string): Promise<PronunciationAnalysis> => {
  const model = "gemini-2.5-flash";

  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      score: { type: Type.INTEGER, description: "Score from 0 to 100 based on accuracy" },
      feedback: { type: Type.STRING, description: "Detailed feedback on pronunciation differences in Vietnamese" },
      mispronouncedWords: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING },
        description: "List of words that were likely mispronounced based on the transcript difference"
      },
      tips: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING },
        description: "Specific tips to improve pronunciation of the missed sounds"
      }
    },
    required: ["score", "feedback", "mispronouncedWords", "tips"],
  };

  const response = await ai.models.generateContent({
    model: model,
    contents: `
      Target Sentence: "${targetText}"
      User Said (Transcribed): "${spokenText}"
      
      Compare the target sentence with what the speech-to-text engine heard. 
      Analyze why the speech engine might have misheard certain words (often due to pronunciation errors like wrong vowel sounds or missing ending sounds).
      Provide feedback in Vietnamese.
    `,
    config: {
      responseMimeType: "application/json",
      responseSchema: responseSchema,
    },
  });

  if (response.text) {
    return JSON.parse(response.text) as PronunciationAnalysis;
  }
  throw new Error("Failed to analyze pronunciation");
};

export const getPracticeSentence = async (level: 'easy' | 'medium' | 'hard'): Promise<string> => {
  const model = "gemini-2.5-flash";
  const prompt = `Generate a single, useful English sentence for pronunciation practice. Level: ${level}. Do not include quotes or explanations, just the sentence.`;
  
  const response = await ai.models.generateContent({
    model: model,
    contents: prompt,
  });

  return response.text?.trim() || "The quick brown fox jumps over the lazy dog.";
};
