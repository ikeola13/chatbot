import './MessageBubble.css';

function MessageBubble({ message }) {
  const isBot = message.sender === 'bot';
  const time = new Date(message.timestamp).toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  });

  return (
    <div className={`message ${isBot ? 'bot-message' : 'user-message'}`}>
      {isBot && (
        <div className="message-avatar">🤖</div>
      )}
      <div className="message-content">
        <p>{message.text}</p>
        <span className="message-time">{time}</span>
      </div>
      {!isBot && (
        <div className="message-avatar user-avatar">👤</div>
      )}
    </div>
  );
}

export default MessageBubble;

