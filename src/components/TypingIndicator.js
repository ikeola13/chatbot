import './TypingIndicator.css';

function TypingIndicator() {
  return (
    <div className="message bot-message typing-indicator">
      <div className="message-avatar">🤖</div>
      <div className="message-content">
        <div className="typing-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
}

export default TypingIndicator;

