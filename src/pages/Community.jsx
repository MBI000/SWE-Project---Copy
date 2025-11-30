import React from 'react';
import { MessageCircle, Users, Hash } from 'lucide-react';
import styles from './Community.module.css';

const Community = () => {
    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <div className={styles.header}>
                <h1 className="text-2xl">Community Hub</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Connect, collaborate, and grow together.</p>
            </div>

            <div className={styles.grid}>
                <div className={styles.chatSection}>
                    <div className={styles.sectionHeader}>
                        <Users className="text-accent" />
                        <h2>Study Groups</h2>
                    </div>

                    <div className={styles.roomList}>
                        <ChatRoom
                            name="Frontend Beginners"
                            members={120}
                            active={15}
                            topic="React, CSS, HTML"
                        />
                        <ChatRoom
                            name="Backend Wizards"
                            members={85}
                            active={8}
                            topic="Node.js, Databases"
                        />
                        <ChatRoom
                            name="AI Enthusiasts"
                            members={200}
                            active={42}
                            topic="Python, ML, Data Science"
                        />
                        <ChatRoom
                            name="Career Advice"
                            members={350}
                            active={25}
                            topic="Interviews, Resume Reviews"
                        />
                    </div>
                </div>

                <div className={styles.eventsSection}>
                    <div className={styles.sectionHeader}>
                        <Hash className="text-accent" />
                        <h2>Trending Topics</h2>
                    </div>
                    <div className={styles.topicList}>
                        <div className={styles.topicItem}>#react-19-updates</div>
                        <div className={styles.topicItem}>#job-market-2025</div>
                        <div className={styles.topicItem}>#system-design</div>
                        <div className={styles.topicItem}>#freelancing-tips</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ChatRoom = ({ name, members, active, topic }) => (
    <div className={styles.roomCard}>
        <div className="flex justify-between items-start mb-2">
            <h3 className={styles.roomName}>{name}</h3>
            <span className={styles.activeCount}>{active} online</span>
        </div>
        <p className={styles.roomTopic}>{topic}</p>
        <div className="flex justify-between items-center mt-3">
            <span className={styles.memberCount}>{members} members</span>
            <button className="btn btn-primary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.875rem' }}>Join</button>
        </div>
    </div>
);

export default Community;
