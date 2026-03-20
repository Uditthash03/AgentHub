const { runGeminiQuery } = require('../services/geminiService');
const Tool = require('../models/toolModel');
const db = require('../config/db'); 

// Get all tools from database
const getTools = async (req, res) => {
  try {
    // Check if tools exist, if not, create them (fallback for new setups)
    const count = await Tool.count();
    if (count === 0) {
      const initialTools = [
        { name: 'Resume Generator AI', description: 'Generates professional ATS-friendly resumes based on your details.', category: 'Career', usage_count: 0 },
        { name: 'Text Summarizer AI', description: 'Summarizes long articles or text into concise key points.', category: 'Productivity', usage_count: 0 },
        { name: 'Email Writer AI', description: 'Writes professional and effective emails based on a short description.', category: 'Writing', usage_count: 0 },
        { name: 'Blog Title Generator AI', description: 'Generates catchy and SEO-optimized blog titles for your topic.', category: 'Marketing', usage_count: 0 },
        { name: 'Code Explainer AI', description: 'Explains complex code snippets line by line in simple terms.', category: 'Coding', usage_count: 0 },
        { name: 'Study Notes Generator AI', description: 'Converts your messy notes or topics into structured study guides.', category: 'Education', usage_count: 0 },
        { name: 'Grammar Improver AI', description: 'Fixes grammatical errors and improves the flow of your writing.', category: 'Writing', usage_count: 0 },
        { name: 'LinkedIn Post Generator AI', description: 'Creates engaging LinkedIn posts to build your professional brand.', category: 'Marketing', usage_count: 0 },
        { name: 'Interview Question Generator AI', description: 'Generates role-specific interview questions to help you practice.', category: 'Career', usage_count: 0 },
        { name: 'Paragraph Rewriter AI', description: 'Rewrites paragraphs to improve clarity, tone, and vocabulary.', category: 'Writing', usage_count: 0 }
      ];
      await Tool.bulkCreate(initialTools);
    }

    const tools = await Tool.findAll({ order: [['category', 'ASC'], ['name', 'ASC']] });
    res.json(tools);
  } catch (error) {
    console.error('Fetch Tools Error:', error);
    res.status(500).json({ error: 'Database error fetching tools' });
  }
};

// Increment usage count and execute tool
const executeTool = async (req, res) => {
  const { id } = req.params;
  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  try {
    const tool = await Tool.findByPk(id);
    if (!tool) {
        return res.status(404).json({ error: 'Tool not found' });
    }

    // Increment usage
    tool.usage_count += 1;
    await tool.save();
    
    // Execute Gemini query
    const result = await runGeminiQuery(prompt);
    res.json({ success: true, result });
  } catch (error) {
    console.error('Execute Tool Error:', error);
    res.status(500).json({ error: 'Failed to execute tool' });
  }
};

module.exports = { getTools, executeTool };
