import { GoogleGenAI } from "@google/genai";
import { Product } from "../types";

let ai: GoogleGenAI | null = null;

const getAiInstance = (): GoogleGenAI | null => {
    if (ai) {
        return ai;
    }
    const apiKey = process.env.API_KEY;
    if (apiKey) {
        ai = new GoogleGenAI({ apiKey });
        return ai;
    }
    console.warn("Gemini API key not found. Style Advisor will not work.");
    return null;
}

export const getStyleAdvice = async (prompt: string, products: Product[]): Promise<string> => {
    const aiInstance = getAiInstance();
    if (!aiInstance) {
        return Promise.resolve("Style Advisor is currently unavailable. Please check the API key configuration.");
    }

    const model = 'gemini-2.5-flash';

    const productInfo = products.map(p => `- ${p.name} (ID: ${p.id}, Category: ${p.category}, Description: ${p.tagline})`).join('\n');

    const fullPrompt = `You are a fashion stylist for an exclusive shoe brand called StrideX. Based on the user's request and the available products, recommend 2-3 shoes. Provide a brief, stylish reason for each recommendation. Be encouraging and use the brand's tone: 'Step Different. Move Bold.'

User request: "${prompt}"

Available Products:
${productInfo}

Your response should be in markdown format. For each recommendation, list the product name in bold, followed by your reasoning. Do not recommend products that are not on the list.
`;

    try {
        const response = await aiInstance.models.generateContent({
            model: model,
            contents: fullPrompt,
        });

        const text = response.text;
        if (!text) {
            return "I'm sorry, I couldn't come up with a recommendation right now. Please try again.";
        }
        return text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return "An error occurred while getting style advice. Please try again later.";
    }
};