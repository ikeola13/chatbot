const CHAT_HISTORY_KEY = 'chatHistory';

export const getWelcomeMessage = () => ({
  id: Date.now(),
  text: "Hello! I'm your AI assistant. How can I help you today?",
  sender: 'bot',
  timestamp: new Date().toISOString()
});

export const loadChatHistory = () => {
  try {
    const savedMessages = localStorage.getItem(CHAT_HISTORY_KEY);
    if (savedMessages) {
      return JSON.parse(savedMessages);
    }
    return null;
  } catch (error) {
    console.error('Error loading chat history:', error);
    return null;
  }
};

export const saveChatHistory = (messages) => {
  try {
    if (messages && messages.length > 0) {
      localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(messages));
    }
  } catch (error) {
    console.error('Error saving chat history:', error);
  }
};

export const clearChatHistory = () => {
  try {
    localStorage.removeItem(CHAT_HISTORY_KEY);
  } catch (error) {
    console.error('Error clearing chat history:', error);
  }
};

