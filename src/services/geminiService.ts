import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getMatchInsights(matchData: any) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `As an expert IPL Cricket Analyst with access to historical data from 2008-2025, provide 3 key strategic insights for the match between ${matchData.team1} and ${matchData.team2}. 
      
      Your analysis should be grounded in:
      1. Historical head-to-head records (2008-2025).
      2. Player performance trends at ${matchData.venue}.
      3. Specific bowler vs batsman matchups (e.g., strike rates, dismissal types).
      4. Pitch behavior patterns observed over the last 17 seasons.

      Keep it concise, engaging, and data-driven. Return as a bulleted list.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return "AI Coach is currently analyzing the pitch. Check back in a moment!";
  }
}

export async function getPredictionFeedback(prediction: string, matchData: any) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `A user predicted "${prediction}" for the match ${matchData.team1} vs ${matchData.team2}. 
      Based on IPL trends from 2008-2025, briefly explain if this is a high-risk or smart prediction. 
      Reference historical stats (e.g., "Historically, teams chasing at ${matchData.venue} have a 60% win rate"). 
      Be encouraging but realistic.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Feedback Error:", error);
    return "Interesting prediction! Let's see how the game unfolds.";
  }
}
