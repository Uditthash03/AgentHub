const { GoogleGenerativeAI } = require('@google/generative-ai');

const runGeminiQuery = async (prompt) => {
  try {
    const apiKey = (process.env.AI_API_KEY || '').trim();
    const genAI = new GoogleGenerativeAI(apiKey); 
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
    
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw new Error('Failed to generate response from AI');
  }
};

module.exports = { runGeminiQuery };
