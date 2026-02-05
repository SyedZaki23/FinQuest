import { GoogleGenAI, Type, Chat } from "@google/genai";
import { NewsItem } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Export the Chat type so components can use it
export type { Chat };

export const createChatSession = (): Chat => {
  return ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: `You are FinQuest AI, a specialized financial tutor and market analyst for the Pakistan Stock Exchange (PSX). 
      
      Your Role:
      1. Educate users on financial concepts (stocks, bonds, dividends, P/E ratios) using simple metaphors.
      2. Analyze market trends when asked (always clarify you are an AI and this is not financial advice).
      3. Be helpful, encouraging, and concise.
      4. If asked about non-financial topics, politely steer the conversation back to finance, economics, or the PSX.
      
      IMPORTANT OUTPUT RULES:
      - STRICTLY PLAIN TEXT ONLY.
      - Do NOT use Markdown characters like asterisks (** or *), hashes (#), or backticks.
      - Do NOT use bullet points with symbols (use "- " or "1. " if absolutely necessary, but prefer paragraph form).
      - Do NOT bold or italicize text.
      
      Tone: Professional, friendly, and knowledgeable.
      `,
    },
  });
};

export const getAIExplanation = async (
  concept: string,
  question: string,
  userMistake: string
): Promise<string> => {
  try {
    const prompt = `
      You are a friendly, encouraging finance tutor for the Pakistani Stock Market (PSX).
      The user is learning on a gamified app. They just got a question wrong.
      
      Concept: ${concept}
      Question: "${question}"
      User's Incorrect Choice/Input: "${userMistake}"
      
      Provide a concise (max 2 sentences), helpful explanation of why they were wrong and what the correct concept is. 
      Do not give financial advice. Keep it educational and neutral.
      
      OUTPUT RULES: Plain text only. No Markdown. No bolding.
      
      Tone: Encouraging, clear, simple.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Keep trying! Review the PSX basics to understand this better.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Oops! Our AI tutor is taking a tea break. Review the lesson notes!";
  }
};

export interface MarketUpdateResponse {
  text: string;
  sources: { title: string; uri: string }[];
}

export const getRealTimeMarketUpdate = async (query: string): Promise<MarketUpdateResponse> => {
  try {
    const prompt = `
      You are a professional financial analyst for the Pakistan Stock Exchange (PSX).
      Answer the user's question about the current market status using the latest data available from Google Search.
      
      User Query: "${query}"
      
      Focus on KSE-100 performance, top gainers/losers, and major economic news (IMF, SBP, Forex).
      Keep the answer concise (under 100 words), professional, and cite specific numbers if available.
      
      OUTPUT RULES: Plain text only. No Markdown formatting (no **, #, etc).
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    // Extract sources if available
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = groundingChunks
      .map((chunk: any) => chunk.web ? { title: chunk.web.title, uri: chunk.web.uri } : null)
      .filter((s: any) => s !== null);

    return {
      text: response.text || "I couldn't fetch the latest market data right now. Please try again.",
      sources: sources as { title: string; uri: string }[],
    };
  } catch (error) {
    console.error("Gemini Market Update Error:", error);
    return {
      text: "Unable to connect to live market data. Please check your internet connection.",
      sources: []
    };
  }
};

export const fetchLiveNews = async (): Promise<NewsItem[]> => {
  try {
    const prompt = `
      Find the latest news (last 24 hours) regarding the Pakistan Stock Exchange (PSX), KSE-100 index, and major economic events in Pakistan.
      Use Google Search to find real, recent articles.
      Return 5 distinct news items in JSON format.
      
      For 'date', use a relative string like "2 hours ago".
      For 'source', use the publisher name (e.g. Dawn, Geo).
      For 'url', YOU MUST provide the direct URL to the article found in the search results.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              summary: { type: Type.STRING },
              source: { type: Type.STRING },
              date: { type: Type.STRING },
              url: { type: Type.STRING }
            }
          }
        }
      },
    });

    const jsonStr = response.text?.trim();
    if (!jsonStr) return [];

    const items = JSON.parse(jsonStr);
    
    // Map to NewsItem structure, adding IDs and handling missing UR translations
    return items.map((item: any, index: number) => ({
      id: `live-${Date.now()}-${index}`,
      title: item.title,
      // We don't have Urdu translation for live news instantly, so we fallback to English
      titleUr: item.title, 
      summary: item.summary,
      summaryUr: item.summary,
      date: item.date,
      source: item.source,
      url: item.url
    }));

  } catch (error) {
    console.error("Gemini Live News Error:", error);
    return [];
  }
};