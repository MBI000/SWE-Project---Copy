import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Target, Users, Zap } from 'lucide-react';
import styles from './Home.module.css';

const Home = () => {
    const [backendStatus, setBackendStatus] = useState('Checking backend...');

    useEffect(() => {
        fetch('/api/status')
            .then(res => res.json())
            .then(data => setBackendStatus(data.message))
            .catch(err => setBackendStatus('Backend not connected'));
    }, []);

    return (
        <div className={styles.home}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className="container">
                    <div className={styles.heroContent}>
                        <h1 className={styles.title}>
                            Master Tech Skills with <span className="text-accent">Focus</span>
                        </h1>
                        <div style={{
                            padding: '0.5rem 1rem',
                            background: 'rgba(0,255,0,0.1)',
                            border: '1px solid var(--accent-color)',
                            borderRadius: '20px',
                            display: 'inline-block',
                            marginBottom: '1rem',
                            fontSize: '0.8rem'
                        }}>
                            Backend Status: {backendStatus}
                        </div>
                        <p className={styles.subtitle}>
                            Stop getting lost in tutorial hell. Follow a structured, AI-driven roadmap
                            curated from the world's best resources.
                        </p>
                        <div className={styles.actions}>
                            <Link to="/roadmap" className="btn btn-primary flex items-center gap-sm">
                                Start Learning <ArrowRight size={18} />
                            </Link>
                            <Link to="/community" className="btn btn-ghost">
                                Join Community
                            </Link>
                        </div>

                        {/* Stats / Social Proof */}
                        <div className={styles.stats}>
                            <div className={styles.statItem}>
                                <span className={styles.statValue}>10k+</span>
                                <span className={styles.statLabel}>Students</span>
                            </div>
                            <div className={styles.statItem}>
                                <span className={styles.statValue}>500+</span>
                                <span className={styles.statLabel}>Curated Resources</span>
                            </div>
                            <div className={styles.statItem}>
                                <span className={styles.statValue}>AI</span>
                                <span className={styles.statLabel}>Powered Guidance</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className={styles.features}>
                <div className="container">
                    <div className="text-center" style={{ marginBottom: '4rem' }}>
                        <h2 className="text-2xl">Why Choose CS Path?</h2>
                        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                            Everything you need to go from beginner to professional.
                        </p>
                    </div>

                    <div className={styles.grid}>
                        <FeatureCard
                            icon={<Layers className="text-accent" size={32} />}
                            title="Structured Roadmaps"
                            description="Clear, step-by-step paths for Frontend, Backend, AI, and more. No more guessing what to learn next."
                        />
                        <FeatureCard
                            icon={<Target className="text-accent" size={32} />}
                            title="Curated Content"
                            description="We aggregate the best free courses, articles, and videos so you don't have to search."
                        />
                        <FeatureCard
                            icon={<Zap className="text-accent" size={32} />}
                            title="AI Personalization"
                            description="Get personalized recommendations and skill analysis to speed up your learning."
                        />
                        <FeatureCard
                            icon={<Users className="text-accent" size={32} />}
                            title="Community & Mentorship"
                            description="Learn with others, share skills, and get help when you're stuck."
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, description }) => {
    return (
        <div className={styles.card}>
            <div className={styles.iconWrapper}>{icon}</div>
            <h3 className={styles.cardTitle}>{title}</h3>
            <p className={styles.cardDescription}>{description}</p>
        </div>
    );
};

export default Home;
