import { Link } from 'react-router-dom';
import './ChatHeader.css';

function ChatHeader({ onClearChat }) {
  return (
    <header className="chat-header">
      <Link to="/" className="back-link">← Back to Home</Link>
      <h1 className="chat-title">Chat</h1>
      <button onClick={onClearChat} className="clear-button">
        Clear Chat
      </button>
    </header>
  );
}

export default ChatHeader;

