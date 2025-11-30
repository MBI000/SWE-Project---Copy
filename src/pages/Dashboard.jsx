import React, { useState, useEffect, useRef } from 'react';
import { PieChart, Activity, Zap, MessageSquare, Award, X, Send } from 'lucide-react';
import styles from './Dashboard.module.css';

const Dashboard = () => {
    const [materials, setMaterials] = useState([]);
    const [aiInsights, setAiInsights] = useState(null);
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi! I'm your AI mentor. Ask me anything about your coding journey.", sender: 'bot' }
    ]);
    const [inputMessage, setInputMessage] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        // Fetch Materials
        fetch('/api/materials')
            .then(res => res.json())
            .then(data => {
                if (data.message === 'success') {
                    setMaterials(data.data);
                }
            })
            .catch(err => console.error('Error fetching materials:', err));

        // Fetch AI Insights
        fetch('/api/ai-insights')
            .then(res => res.json())
            .then(data => {
                if (data.message === 'success') {
                    setAiInsights(data.data);
                }
            })
            .catch(err => console.error('Error fetching AI insights:', err));
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [messages, isChatOpen]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!inputMessage.trim()) return;

        const userMsg = { id: Date.now(), text: inputMessage, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInputMessage('');
        setIsTyping(true);

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userMsg.text })
            });
            const data = await res.json();

            if (data.message === 'success') {
                const botMsg = { id: Date.now() + 1, text: data.data.response, sender: 'bot' };
                setMessages(prev => [...prev, botMsg]);
            }
        } catch (error) {
            console.error('Error sending message:', error);
            setMessages(prev => [...prev, { id: Date.now() + 1, text: "Sorry, I'm having trouble connecting right now.", sender: 'bot' }]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <div className={styles.header}>
                <h1 className="text-2xl">Welcome back, Student</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Here's your learning progress and AI insights.</p>
            </div>

            <div className={styles.grid}>
                {/* Progress Overview */}
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <h3 className={styles.cardTitle}>Current Progress</h3>
                        <Activity className="text-accent" />
                    </div>
                    <div className={styles.progressContainer}>
                        <div className={styles.progressItem}>
                            <div className="flex justify-between mb-2">
                                <span>Frontend Track</span>
                                <span>45%</span>
                            </div>
                            <div className={styles.progressBar}>
                                <div className={styles.progressFill} style={{ width: '45%' }}></div>
                            </div>
                        </div>
                        <div className={styles.progressItem}>
                            <div className="flex justify-between mb-2">
                                <span>React Skills</span>
                                <span>60%</span>
                            </div>
                            <div className={styles.progressBar}>
                                <div className={styles.progressFill} style={{ width: '60%', background: 'var(--text-accent)' }}></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* AI Skill Analysis */}
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <h3 className={styles.cardTitle}>AI Skill Analysis</h3>
                        <PieChart className="text-accent" />
                    </div>
                    <div className={styles.aiContent}>
                        {aiInsights ? (
                            <p className={styles.aiText}>
                                {aiInsights.text} <strong>{aiInsights.topics.split(',').join(' and ')}</strong>.
                            </p>
                        ) : (
                            <p className={styles.aiText}>Loading insights...</p>
                        )}
                        <button
                            className="btn btn-primary"
                            style={{ width: '100%', marginTop: '1rem' }}
                            onClick={() => {
                                setIsChatOpen(true);
                                setInputMessage("Generate a practice plan for me based on my progress.");
                                // Optional: Auto-submit could be done here, but letting user confirm is often better.
                                // If we want auto-submit, we'd need to refactor handleSendMessage to accept a string arg.
                            }}
                        >
                            Generate Practice Plan
                        </button>
                    </div>
                </div>

                {/* Personalized Roadmap */}
                <div className={`${styles.card} ${styles.fullWidth}`}>
                    <div className={styles.cardHeader}>
                        <h3 className={styles.cardTitle}>Personalized Roadmap</h3>
                        <Zap className="text-accent" />
                    </div>
                    <div className={styles.roadmapPlaceholder}>
                        {materials.length > 0 ? (
                            materials.map((item, index) => (
                                <React.Fragment key={item.id}>
                                    <div className={`${styles.step} ${item.status === 'future' ? styles.future : ''}`}>
                                        <div className={styles.stepIcon}><Award size={20} /></div>
                                        <div className={styles.stepContent}>
                                            <h4>{item.title}</h4>
                                            <p>{item.subtitle}</p>
                                        </div>
                                    </div>
                                    {index < materials.length - 1 && <div className={styles.line}></div>}
                                </React.Fragment>
                            ))
                        ) : (
                            <p style={{ color: 'var(--text-secondary)' }}>Loading roadmap...</p>
                        )}
                    </div>
                </div>
            </div>

            {/* Chatbot Widget */}
            {!isChatOpen && (
                <div className={styles.chatButton} onClick={() => setIsChatOpen(true)}>
                    <MessageSquare size={24} />
                </div>
            )}

            {isChatOpen && (
                <div className={styles.chatWindow}>
                    <div className={styles.chatHeader}>
                        <div className="flex items-center gap-2">
                            <MessageSquare size={18} />
                            <span>AI Mentor</span>
                        </div>
                        <X size={18} style={{ cursor: 'pointer' }} onClick={() => setIsChatOpen(false)} />
                    </div>
                    <div className={styles.chatBody}>
                        {messages.map(msg => (
                            <div key={msg.id} className={`${styles.message} ${msg.sender === 'user' ? styles.userMessage : styles.botMessage}`}>
                                {msg.text}
                            </div>
                        ))}
                        {isTyping && (
                            <div className={`${styles.message} ${styles.botMessage}`}>
                                <em>Typing...</em>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                    <form className={styles.chatInputArea} onSubmit={handleSendMessage}>
                        <input
                            type="text"
                            className={styles.chatInput}
                            placeholder="Type a message..."
                            value={inputMessage}
                            onChange={(e) => setInputMessage(e.target.value)}
                        />
                        <button type="submit" className={styles.sendButton} disabled={!inputMessage.trim() || isTyping}>
                            <Send size={18} />
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
