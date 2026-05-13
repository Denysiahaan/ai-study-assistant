// LocalStorage utility functions for managing conversations and settings

const STORAGE_KEYS = {
  CONVERSATIONS: 'study_assistant_conversations',
  CURRENT_CHAT: 'study_assistant_current_chat',
  SETTINGS: 'study_assistant_settings',
};

// Get all conversations
export const getConversations = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.CONVERSATIONS);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading conversations:', error);
    return [];
  }
};

// Save all conversations
export const saveConversations = (conversations) => {
  try {
    localStorage.setItem(STORAGE_KEYS.CONVERSATIONS, JSON.stringify(conversations));
  } catch (error) {
    console.error('Error saving conversations:', error);
  }
};

// Get a specific conversation by ID
export const getConversation = (id) => {
  const conversations = getConversations();
  return conversations.find(conv => conv.id === id);
};

// Create a new conversation
export const createConversation = (subject = 'General', mode = 'explain') => {
  const conversations = getConversations();
  const newConversation = {
    id: Date.now().toString(),
    title: 'New Chat',
    subject,
    mode,
    messages: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  conversations.unshift(newConversation);
  saveConversations(conversations);
  setCurrentChatId(newConversation.id);
  return newConversation;
};

// Update a conversation
export const updateConversation = (id, updates) => {
  const conversations = getConversations();
  const index = conversations.findIndex(conv => conv.id === id);
  if (index !== -1) {
    conversations[index] = {
      ...conversations[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    saveConversations(conversations);
    return conversations[index];
  }
  return null;
};

// Delete a conversation
export const deleteConversation = (id) => {
  const conversations = getConversations();
  const filtered = conversations.filter(conv => conv.id !== id);
  saveConversations(filtered);
  
  // If deleted conversation was current, clear current chat
  if (getCurrentChatId() === id) {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_CHAT);
  }
};

// Add a message to a conversation
export const addMessage = (conversationId, message) => {
  const conversation = getConversation(conversationId);
  if (conversation) {
    conversation.messages.push({
      ...message,
      timestamp: new Date().toISOString(),
    });
    
    // Auto-generate title from first user message
    if (conversation.messages.length === 1 && message.role === 'user') {
      conversation.title = generateTitle(message.content);
    }
    
    updateConversation(conversationId, conversation);
  }
};

// Generate a title from the first message
const generateTitle = (content) => {
  const maxLength = 50;
  const cleaned = content.trim().replace(/\n/g, ' ');
  if (cleaned.length <= maxLength) {
    return cleaned;
  }
  return cleaned.substring(0, maxLength) + '...';
};

// Get current chat ID
export const getCurrentChatId = () => {
  return localStorage.getItem(STORAGE_KEYS.CURRENT_CHAT);
};

// Set current chat ID
export const setCurrentChatId = (id) => {
  localStorage.setItem(STORAGE_KEYS.CURRENT_CHAT, id);
};

// Get settings
export const getSettings = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return data ? JSON.parse(data) : { theme: 'light' };
  } catch (error) {
    console.error('Error loading settings:', error);
    return { theme: 'light' };
  }
};

// Save settings
export const saveSettings = (settings) => {
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  } catch (error) {
    console.error('Error saving settings:', error);
  }
};

// Search conversations
export const searchConversations = (query) => {
  const conversations = getConversations();
  const lowerQuery = query.toLowerCase();
  
  return conversations.filter(conv => {
    // Search in title
    if (conv.title.toLowerCase().includes(lowerQuery)) {
      return true;
    }
    
    // Search in messages
    return conv.messages.some(msg => 
      msg.content.toLowerCase().includes(lowerQuery)
    );
  });
};

// Rename conversation
export const renameConversation = (id, newTitle) => {
  updateConversation(id, { title: newTitle });
};
