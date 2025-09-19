import { useState, useEffect, useRef } from 'react';
import './styles.scss';
import axios from 'axios';

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const messagesEndRef = useRef(null);

  
  const API_BASE = 'https://newsbot-backend.vercel.app';
  

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Scroll on message change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Create new session on mount
  useEffect(() => {
    const initSession = async () => {
      try {
        const res = await axios.post(`${API_BASE}/session`);
        setSessionId(res.data.sessionId); 
      } catch (err) {
        console.error("Error creating session:", err);
      }
    };
    initSession();
  }, []);
  

  // Send user message and get top-k articles
  const sendMessage = async (text) => {
    if (!text.trim()) return;
    if (!sessionId) {
      console.error("Session ID not set yet");
      return;
    }
  
    const userMessage = { id: Date.now(), text: text.trim(), isUser: true, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);
  
    try {
      const response = await axios.post(`${API_BASE}/chat`, {
        sessionId, 
        message: text.trim()
      });
  
      const botResponse = response.data.message;
      const articles = response.data.articles;
  
      setMessages(prev => [
        ...prev,
        { id: Date.now() + 1, text: botResponse, isUser: false, timestamp: new Date() }
      ]);
  
    } catch (err) {
      console.error("Error fetching from backend:", err);
    } finally {
      setIsTyping(false);
    }
  };
  
  

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(inputText);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(inputText);
    }
  };

  // Clear chat history
  const resetSession = async () => {
    if (!sessionId) return;
    try {
      await axios.post(`${API_BASE}/session/${sessionId}`);
      const res = await axios.post(`${API_BASE}/session`);
      setSessionId(res.data.sessionId);
      setMessages([]);
      setIsTyping(false);
    } catch (err) {
      console.error('Error resetting session:', err);
    }
  };

  const formatTime = (date) => date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="chat-container">
      {/* Header */}
      <div className="chat-header">
        <div>
          <h1 className="chat-title">NewsBot</h1>
          <p className="chat-subtitle">Top-k news articles based on your query</p>
        </div>
        <button onClick={resetSession} className="reset-button">
          Reset Session
        </button>
      </div>

      {/* Messages Container */}
      <div className="messages-container">
        {messages.length === 0 && (
          <div className="welcome-section">
            <div className="welcome-icon">
              <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h3 className="welcome-title">Welcome to NewsBot</h3>
            <p className="welcome-text">
              Start a conversation by typing a message below. <br />I will show top-k matching news articles.
            </p>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`message-wrapper ${message.isUser ? 'user-message' : 'bot-message'}`}
          >
            <div className={`message-bubble ${message.isUser ? 'user-bubble' : 'bot-bubble'}`}>
            <div className="message-text">
            {message.text.split("\n").map((line, i) => {
                // Check if the line contains a URL in parentheses
                const urlMatch = line.match(/\((https?:\/\/[^\s)]+)\)/);
                if (urlMatch) {
                const url = urlMatch[1];
                const textWithoutUrl = line.replace(`(${url})`, "");
                return (
                    <p key={i}>
                    {textWithoutUrl}{" "}
                    <a href={url} target="_blank" rel="noopener noreferrer">
                        {url}
                    </a>
                    </p>
                );
                } else {
                return <p key={i}>{line}</p>;
                }
            })}
            </div>
              <p className="message-time">
                {formatTime(message.timestamp)}
              </p>
            </div>
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="message-wrapper bot-message">
            <div className="message-bubble bot-bubble">
              <div className="typing-indicator">
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="input-area">
        <form onSubmit={handleSubmit} className="input-form">
          <div className="input-wrapper">
          <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              className="message-input"
              rows={1}
            />
          </div>
          <button
            type="submit"
            disabled={!inputText.trim() || isTyping}
            className="send-button"
          >
            <svg className="send-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 12h16M12 4l8 8-8 8" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chat;
