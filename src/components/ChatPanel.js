import React, { useState, useRef, useEffect } from 'react';
import './ChatPanel.css';

const ChatPanel = ({ topic, messages, onSearch, loading }) => {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() && !loading) {
      onSearch(inputValue.trim());
      setInputValue('');
    }
  };

  return (
    <div className="chat-panel">
      <div className="chat-header">
        <button className="back-button">←</button>
        <h2 className="chat-title">{topic || 'New Conversation'}</h2>
        <button className="fullscreen-button">⛶</button>
      </div>
      
      <div className="chat-messages">
        {messages.map((message) => (
          <div key={message.id} className={`message ${message.sender}`}>
            <div className="message-avatar">
              {message.sender === 'scout' ? 'S' : 'U'}
            </div>
            <div className="message-content">
              <div className="message-bubble">
                {message.text}
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="message scout">
            <div className="message-avatar">S</div>
            <div className="message-content">
              <div className="message-bubble loading">
                Searching conversations...
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="chat-input-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="chat-input"
          placeholder="Type your search query..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={loading}
        />
        <button 
          type="submit" 
          className="send-button"
          disabled={loading || !inputValue.trim()}
        >
          →
        </button>
      </form>
    </div>
  );
};

export default ChatPanel;

