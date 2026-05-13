// AI Service for communicating with OpenAI API

import { generateSystemPrompt } from '../utils/systemPrompt';

const API_KEY = import.meta.env.VITE_OPENAI_API_KEY;
const API_URL = 'https://api.openai.com/v1/chat/completions';

/**
 * Generate AI response using OpenAI API
 * @param {Array} messages - Array of message objects with role and content
 * @param {string} subject - The subject area
 * @param {string} mode - The teaching mode
 * @returns {Promise<Object>} Response object with content and token usage
 */
export const generateAIResponse = async (messages, subject, mode) => {
  if (!API_KEY || API_KEY === 'your_api_key_here') {
    throw new Error('OpenAI API key not configured. Please add VITE_OPENAI_API_KEY to your .env file.');
  }

  const systemPrompt = generateSystemPrompt(subject, mode);
  
  const requestBody = {
    model: 'gpt-3.5-turbo',
    messages: [
      { role: 'system', content: systemPrompt },
      ...messages,
    ],
    temperature: 0.7,
    max_tokens: 2000,
  };

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `API request failed with status ${response.status}`);
    }

    const data = await response.json();
    
    return {
      content: data.choices[0].message.content,
      usage: {
        promptTokens: data.usage.prompt_tokens,
        completionTokens: data.usage.completion_tokens,
        totalTokens: data.usage.total_tokens,
      },
    };
  } catch (error) {
    console.error('AI Service Error:', error);
    throw error;
  }
};

/**
 * Estimate token count (rough approximation)
 * @param {string} text - Text to estimate
 * @returns {number} Estimated token count
 */
export const estimateTokens = (text) => {
  // Rough estimation: ~4 characters per token
  return Math.ceil(text.length / 4);
};

/**
 * Calculate total tokens in conversation
 * @param {Array} messages - Array of messages
 * @returns {number} Total estimated tokens
 */
export const calculateConversationTokens = (messages) => {
  return messages.reduce((total, msg) => {
    return total + estimateTokens(msg.content);
  }, 0);
};
