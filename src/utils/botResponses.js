export const getBotResponse = (userMessage) => {
  const lowerMessage = userMessage.toLowerCase().trim();

  // Greetings
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return "Hello! How can I assist you today?";
  }

  // Goodbye
  if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye') || lowerMessage.includes('see you')) {
    return "Please don't go! I'm here to help you.";
  }

  // How are you
  if (lowerMessage.includes('how are you') || lowerMessage.includes("how're you")) {
    return "I'm doing great, thank you for asking! I'm here and ready to help. How can I assist you?";
  }

  // Name
  if (lowerMessage.includes('your name') || lowerMessage.includes("who are you")) {
    return "I'm ChatBot, your friendly AI assistant! I'm here to help answer questions and have conversations with you.";
  }

  // Help
  if (lowerMessage.includes('help') || lowerMessage.includes('what can you do')) {
    return "I can help you with various questions and conversations! Try asking me about general topics, or just chat with me about anything you'd like.";
  }

  // Weather
  if (lowerMessage.includes('weather')) {
    return "I don't have access to real-time weather data, but I'd recommend checking a weather app or website for accurate forecasts!";
  }

  // Time
  if (lowerMessage.includes('time') || lowerMessage.includes('what time')) {
    return `The current time is ${new Date().toLocaleTimeString()}.`;
  }

  // Date
  if (lowerMessage.includes('date') || lowerMessage.includes('what date')) {
    return `Today's date is ${new Date().toLocaleDateString()}.`;
  }

  // Question responses
  if (lowerMessage.endsWith('?')) {
    return "That's an interesting question! I'm a simple chatbot, so I might not have all the answers, but I'm happy to chat with you about it.";
  }

  // Default responses based on keywords
  const responses = [
    "That's interesting! Tell me more about that.",
    "I understand. How can I help you further?",
    "Thanks for sharing! Is there anything specific you'd like to know?",
    "I see. What else would you like to discuss?",
    "Got it! Feel free to ask me anything else.",
    "Interesting point! What would you like to explore next?"
  ];

  // If message contains certain keywords, give more specific responses
  if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
    return "You're welcome! I'm glad I could help. Anything else you'd like to know?";
  }

  if (lowerMessage.includes('sorry') || lowerMessage.includes('apologize')) {
    return "No need to apologize! I'm here to help. What can I assist you with?";
  }

  // Random response for general conversation
  return responses[Math.floor(Math.random() * responses.length)];
};

