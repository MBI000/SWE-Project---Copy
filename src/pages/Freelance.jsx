import React from 'react';
import { Briefcase, RefreshCw, Star, DollarSign, MessageCircle } from 'lucide-react';
import styles from './Freelance.module.css';

const Freelance = () => {
    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <div className={styles.header}>
                <h1 className="text-2xl">Freelance & Career Hub</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Monetize your skills and collaborate with others.</p>
            </div>

            <div className={styles.grid}>
                {/* Job Suggestions */}
                <div className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <Briefcase className="text-accent" />
                        <h2>Recommended Jobs</h2>
                    </div>
                    <p className={styles.sectionDesc}>Based on your <strong>Frontend</strong> skills (React, CSS).</p>

                    <div className={styles.jobList}>
                        <JobCard
                            title="Convert Figma to React"
                            platform="Upwork"
                            budget="$200 - $500"
                            difficulty="Intermediate"
                        />
                        <JobCard
                            title="Fix CSS Responsiveness"
                            platform="Fiverr"
                            budget="$50 - $100"
                            difficulty="Beginner"
                        />
                        <JobCard
                            title="Build a Landing Page"
                            platform="Freelancer"
                            budget="$300"
                            difficulty="Intermediate"
                        />
                    </div>
                </div>

                {/* Skill Exchange */}
                <div className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <RefreshCw className="text-accent" />
                        <h2>Skill Exchange</h2>
                    </div>
                    <p className={styles.sectionDesc}>Trade your skills with other students.</p>

                    <div className={styles.exchangeList}>
                        <ExchangeCard
                            user="Sarah M."
                            offering="UI Design (Figma)"
                            seeking="React Help"
                        />
                        <ExchangeCard
                            user="David K."
                            offering="Python Scripting"
                            seeking="CSS Animations"
                        />
                        <ExchangeCard
                            user="Alex R."
                            offering="Backend (Node.js)"
                            seeking="Frontend Polish"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

const JobCard = ({ title, platform, budget, difficulty }) => (
    <div className={styles.card}>
        <div className="flex justify-between items-start mb-2">
            <h3 className={styles.cardTitle}>{title}</h3>
            <span className={styles.platformBadge}>{platform}</span>
        </div>
        <div className="flex justify-between items-center text-sm text-secondary">
            <span className="flex items-center gap-xs"><DollarSign size={14} /> {budget}</span>
            <span className={styles.difficulty}>{difficulty}</span>
        </div>
        <button className={`btn btn-primary ${styles.applyBtn}`}>Apply Now</button>
    </div>
);

const ExchangeCard = ({ user, offering, seeking }) => (
    <div className={styles.card}>
        <div className="flex items-center gap-sm mb-3">
            <div className={styles.avatar}>{user[0]}</div>
            <span className={styles.userName}>{user}</span>
        </div>
        <div className={styles.exchangeDetails}>
            <div className={styles.exchangeItem}>
                <span className={styles.label}>Offering:</span>
                <span className={styles.value}>{offering}</span>
            </div>
            <div className={styles.exchangeItem}>
                <span className={styles.label}>Seeking:</span>
                <span className={styles.value}>{seeking}</span>
            </div>
        </div>
        <button className={`btn btn-ghost ${styles.chatBtn}`}>
            <MessageCircle size={16} /> Chat
        </button>
    </div>
);

export default Freelance;
