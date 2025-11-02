import { useState, useEffect } from 'react';
import { loadChatHistory, saveChatHistory, getWelcomeMessage } from '../utils/storage';

export const useChatHistory = () => {
  const [messages, setMessages] = useState([]);

  // Load messages from localStorage on component mount
  useEffect(() => {
    const savedMessages = loadChatHistory();
    if (savedMessages) {
      setMessages(savedMessages);
    } else {
      setMessages([getWelcomeMessage()]);
    }
  }, []);

  // Save messages to localStorage whenever messages change
  useEffect(() => {
    if (messages.length > 0) {
      saveChatHistory(messages);
    }
  }, [messages]);

  const addMessage = (message) => {
    setMessages(prev => [...prev, message]);
  };

  const clearMessages = () => {
    const welcomeMessage = getWelcomeMessage();
    setMessages([welcomeMessage]);
    saveChatHistory([welcomeMessage]);
  };

  return { messages, addMessage, clearMessages, setMessages };
};

