import React, { useState, useEffect } from 'react';
import './App.css';
import ChatPanel from './components/ChatPanel';
import EngagementStrategies from './components/EngagementStrategies';
import Sidebar from './components/Sidebar';

function App() {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [strategies, setStrategies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'scout',
      text: "Hi! I'm Scout, your AI buyer conversation finder. I can help you discover: What topic or product would you like me to scout for you?",
      timestamp: new Date()
    }
  ]);

  const handleSearch = async (topic) => {
    setSelectedTopic(topic);
    setLoading(true);
    
    // Add user message
    const userMessage = {
      id: messages.length + 1,
      sender: 'user',
      text: `Find me people talking about ${topic}.`,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);

    try {
      // Call backend API
      const token = localStorage.getItem('id_token') || 
                   (localStorage.getItem('user_context') ? JSON.parse(localStorage.getItem('user_context')).id_token : null);
      
      const backendUrl = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8000';
      const response = await fetch(`${backendUrl}/api/scout/search`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token || ''
        },
        body: JSON.stringify({ query: topic })
      });

      if (!response.ok) {
        throw new Error('Failed to search conversations');
      }

      const data = await response.json();
      
      // Add scout response
      const scoutMessage = {
        id: messages.length + 2,
        sender: 'scout',
        text: `Perfect! I found several active conversations about ${topic}. Here are the most relevant ones with high buyer intent:`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, scoutMessage]);
      
      setStrategies(data.strategies || []);
    } catch (error) {
      console.error('Error searching conversations:', error);
      const errorMessage = {
        id: messages.length + 2,
        sender: 'scout',
        text: 'Sorry, I encountered an error while searching. Please try again.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <Sidebar />
      <div className="main-content">
        <ChatPanel 
          topic={selectedTopic}
          messages={messages}
          onSearch={handleSearch}
          loading={loading}
        />
        <EngagementStrategies 
          strategies={strategies}
          topic={selectedTopic}
        />
      </div>
    </div>
  );
}

export default App;

