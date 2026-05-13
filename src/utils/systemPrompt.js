// System prompt generator based on subject and mode

const BASE_PROMPT = "You are an expert academic tutor. Explain concepts clearly and step-by-step using simple language. Be accurate, encouraging, and educational.";

const MODE_PROMPTS = {
  explain: "Provide detailed explanations with examples and analogies. Break down complex topics into understandable parts. Use real-world examples when possible.",
  quiz: "Generate 5 practice questions based on the user's topic. Include multiple choice, true/false, or short answer questions. After the user attempts to answer, provide the correct answers with detailed explanations.",
  summary: "Create concise bullet-point summaries of the topic. Focus on key concepts, main ideas, and important details. Keep it organized and easy to scan.",
};

const SUBJECT_PROMPTS = {
  mathematics: "When explaining mathematical concepts, include formulas, step-by-step solutions, and worked examples. Use proper mathematical notation. Explain the reasoning behind each step.",
  programming: "Include code examples in markdown format with proper syntax highlighting. Explain programming concepts with practical examples. Mention best practices and common pitfalls.",
  database: "Include SQL examples when relevant. Explain database concepts with practical scenarios. Cover both theory and implementation details.",
  physics: "Include formulas and practical examples. Explain the physical principles and their real-world applications. Use diagrams descriptions when helpful.",
  chemistry: "Explain chemical concepts with equations and examples. Include practical applications and safety considerations when relevant.",
  statistics: "Include formulas and their interpretations. Explain statistical concepts with real-world examples. Cover both the mathematical theory and practical application.",
  general: "Adapt your teaching style to the topic at hand. Use clear explanations and relevant examples.",
};

/**
 * Generate a system prompt based on subject and mode
 * @param {string} subject - The subject area (mathematics, programming, etc.)
 * @param {string} mode - The teaching mode (explain, quiz, summary)
 * @returns {string} The complete system prompt
 */
export const generateSystemPrompt = (subject, mode) => {
  const modePrompt = MODE_PROMPTS[mode] || MODE_PROMPTS.explain;
  const subjectPrompt = SUBJECT_PROMPTS[subject] || SUBJECT_PROMPTS.general;
  
  return `${BASE_PROMPT}\n\n${modePrompt}\n\n${subjectPrompt}`;
};

/**
 * Get available subjects
 * @returns {Array} List of subject options
 */
export const getSubjects = () => [
  { value: 'mathematics', label: 'Mathematics', icon: '📐' },
  { value: 'programming', label: 'Programming', icon: '💻' },
  { value: 'database', label: 'Database', icon: '🗄️' },
  { value: 'physics', label: 'Physics', icon: '⚛️' },
  { value: 'chemistry', label: 'Chemistry', icon: '🧪' },
  { value: 'statistics', label: 'Statistics', icon: '📊' },
  { value: 'general', label: 'General', icon: '📚' },
];

/**
 * Get available modes
 * @returns {Array} List of mode options
 */
export const getModes = () => [
  { value: 'explain', label: 'Explain Mode', icon: '💡', description: 'Get detailed explanations' },
  { value: 'quiz', label: 'Quiz Mode', icon: '❓', description: 'Practice with questions' },
  { value: 'summary', label: 'Summary Mode', icon: '📝', description: 'Get concise summaries' },
];
