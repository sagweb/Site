import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });

export async function generateCaption(mediaUrl: string, type: 'photo' | 'video') {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          text: `You are a social media expert. Write a short, engaging, and vibrant caption for this social media ${type}. 
          The caption should be creative and include 2-3 relevant hashtags.
          Context: The user is uploading this to a vibrant photo/video sharing app.`
        },
        {
          inlineData: {
            mimeType: type === 'photo' ? 'image/jpeg' : 'video/mp4',
            data: await fetch(mediaUrl).then(res => res.arrayBuffer()).then(buf => btoa(String.fromCharCode(...new Uint8Array(buf))))
          }
        }
      ]
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Caption Error:", error);
    return "Exploring the vibrant world of VibeShare! ✨ #VibeShare #NewPost";
  }
}
