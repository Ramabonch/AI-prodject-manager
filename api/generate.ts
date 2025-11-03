import { GoogleGenAI, Type } from "@google/genai";
import type { VercelRequest, VercelResponse } from '@vercel/node';

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        projectName: { type: Type.STRING },
        summary: { type: Type.STRING },
        coreProblem: { type: Type.STRING },
        keyFeatures: { type: Type.ARRAY, items: { type: Type.STRING } },
        integrations: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    name: { type: Type.STRING },
                    description: { type: Type.STRING },
                },
                required: ['name', 'description'],
            },
        },
        techStack: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    category: { type: Type.STRING },
                    technologies: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: ['category', 'technologies'],
            },
        },
        technicalPrompt: { type: Type.STRING },
    },
    required: [
        'projectName', 'summary', 'coreProblem', 'keyFeatures',
        'integrations', 'techStack', 'technicalPrompt'
    ],
};


export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!process.env.API_KEY) {
    return res.status(500).json({ error: 'API_KEY environment variable not set' });
  }
  
  try {
    const { userInput } = req.body;

    if (!userInput) {
      return res.status(400).json({ error: 'userInput is required' });
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `
You are a world-class software architect and project manager. Your task is to analyze a user's raw, brainstormed idea for a software project and transform it into a structured project plan and a technical prompt for implementation.

The user's input will be in Russian. You MUST provide your entire response in Russian.

Analyze the following user input and generate a JSON object that conforms to the provided schema.

User Input:
---
${userInput}
---

Your response MUST be a valid JSON object. Do not include any text or markdown formatting before or after the JSON block.
    `;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: responseSchema,
        },
    });

    const jsonText = response.text.trim();
    const plan = JSON.parse(jsonText);

    return res.status(200).json(plan);

  } catch (error) {
    console.error("Error in serverless function:", error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred";
    return res.status(500).json({ error: `Failed to generate plan: ${errorMessage}` });
  }
}
