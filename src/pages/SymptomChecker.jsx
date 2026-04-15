import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, AlertTriangle } from 'lucide-react';
import './SymptomChecker.css';

const SymptomChecker = () => {
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: 'Hello! I am Medivista AI. Please describe what you are feeling in detail.' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasCompleted, setHasCompleted] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim() || hasCompleted) return;

    const userMsg = { id: Date.now(), type: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Mock AI Logic
    setTimeout(() => {
      setIsTyping(false);
      
      if (messages.length === 1) {
        setMessages(prev => [...prev, { 
          id: Date.now(), 
          type: 'bot', 
          text: 'I understand. How long have you been experiencing these symptoms, and is there any associated pain?' 
        }]);
      } else {
        setHasCompleted(true);
        setMessages(prev => [...prev, { 
          id: Date.now(), 
          type: 'bot', 
          isResult: true,
          urgency: 'medium',
          title: 'Possible Assessment: Mild Migraine / Tension Headache',
          text: 'Based on your input, this appears to be ' + userMsg.text.toLowerCase().includes('headache') ? 'a tension headache.' : 'a mildly concerning condition.',
          steps: [
            'Rest in a quiet, dark room.',
            'Ensure adequate hydration (drink at least 500ml of water now).',
            'If symptoms persist or worsen with vomiting or vision changes, consult a doctor immediately.'
          ]
        }]);
      }
    }, 1500);
  };

  return (
    <div className="symptom-page animate-fade-in">
      <div className="page-header">
        <h1>AI Symptom Intelligence</h1>
        <p className="subtitle">Describe your symptoms naturally. We will guide you on the next steps.</p>
      </div>

      <div className="chat-container glass-panel">
        <div className="chat-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`message-wrapper ${msg.type}`}>
              <div className="avatar-wrapper">
                {msg.type === 'bot' ? <Bot size={20} /> : <User size={20} />}
              </div>
              
              {!msg.isResult ? (
                <div className="message-bubble">
                  {msg.text}
                </div>
              ) : (
                <div className={`result-card priority-${msg.urgency}`}>
                  <div className="result-header">
                    <AlertTriangle size={24} />
                    <h3>{msg.title}</h3>
                  </div>
                  <p>{msg.text}</p>
                  <div className="action-steps">
                    <h4>Recommended Actions:</h4>
                    <ul>
                      {msg.steps.map((step, idx) => (
                        <li key={idx}>{step}</li>
                      ))}
                    </ul>
                  </div>
                  <button className="btn-primary mt-3">Book Doctor Consultation</button>
                </div>
              )}
            </div>
          ))}
          
          {isTyping && (
            <div className="message-wrapper bot">
              <div className="avatar-wrapper"><Bot size={20} /></div>
              <div className="typing-indicator">
                <span></span><span></span><span></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input-area">
          <input 
            type="text" 
            placeholder={hasCompleted ? "Analysis complete." : "Type your symptoms... e.g., 'I have a throbbing headache since morning'"}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            disabled={hasCompleted || isTyping}
          />
          <button 
            className="send-btn" 
            onClick={handleSend}
            disabled={!input.trim() || hasCompleted || isTyping}
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SymptomChecker;
