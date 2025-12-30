import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function classifyArticle(title: string, content: string) {
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

        const prompt = `Analyze this news article and determine if it's about corruption in India.

Title: ${title}
Content: ${content}

Return a valid JSON object (no markdown formatting) with the following structure:
{
  "isCorruptionRelated": boolean,
  "confidence": number (0-1),
  "persons": [{ "name": "string", "role": "string", "position": "string" }],
  "organizations": [{ "name": "string", "type": "string" }],
  "allegedAmount": number or null,
  "caseType": "bribery|embezzlement|fraud|scam|other",
  "summary": "brief description",
  "entities": ["list of key entities found"]
}`;

        const result = await model.generateContent(prompt);
        const responseText = result.response.text();

        // Clean up markdown if present
        const jsonStr = responseText.replace(/```json\n|\n```/g, '').trim();

        return JSON.parse(jsonStr);
    } catch (error) {
        console.error('Gemini classification error:', error);
        return null;
    }
}
