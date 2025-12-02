import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Circle, Book, Video, FileText } from 'lucide-react';
import { roadmaps } from '../data/roadmaps';
import styles from './RoadmapDetail.module.css';

const RoadmapDetail = () => {
    const { id } = useParams();
    const roadmap = roadmaps.find(r => r.id === id);

    const [selectedTopic, setSelectedTopic] = useState(null);
    const [completed, setCompleted] = useState({});
    const toggleCompleted = (key) => {
        setCompleted(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    if (!roadmap) {
        return <div className="container text-center" style={{ padding: '4rem' }}>Roadmap not found</div>;
    }

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>

            <Link to="/roadmap" className={styles.backLink}>
                <ArrowLeft size={16} /> Back to Roadmaps
            </Link>

            <div className={styles.header}>
                <h1 className={styles.title}>{roadmap.title}</h1>
                <p className={styles.description}>{roadmap.description}</p>
            </div>
            <div className={styles.timeline}>
                {roadmap.levels.map((level, levelIndex) => (
                    <div key={level.id} className={styles.levelSection}>
                        <div className={styles.levelHeader}>
                            <div className={styles.levelBadge}>Level {levelIndex + 1}</div>
                            <h2 className={styles.levelTitle}>{level.title}</h2>
                        </div>

                        <div className={styles.topicsGrid}>
                            {level.topics.map((topic, topicIndex) => {
                                const key = `${levelIndex}-${topicIndex}`;
                                const isCompleted = completed[key];

                                return (
                                    <div
                                        key={topicIndex}
                                        className={styles.topicCard}
                                        onClick={() => setSelectedTopic(topic)}
                                    >
                                        <div className={styles.topicHeader}>
                                            <span className={styles.topicTitle}>{topic}</span>

                                            <span
                                                onClick={(e) => {
                                                    e.stopPropagation(); 
                                                    toggleCompleted(key);
                                                }}
                                                style={{ cursor: "pointer" }}
                                            >
                                                {isCompleted ? (
                                                    <CheckCircle size={20} color="green" />
                                                ) : (
                                                    <Circle size={20} className={styles.statusIcon} />
                                                )}
                                            </span>
                                        </div>

                                        <div className={styles.resources}>
                                            <button className={styles.resourceBtn} title="Course"><Video size={14} /></button>
                                            <button className={styles.resourceBtn} title="Article"><FileText size={14} /></button>
                                            <button className={styles.resourceBtn} title="Documentation"><Book size={14} /></button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {selectedTopic && (
                <div className={styles.overlay} onClick={() => setSelectedTopic(null)}>
                    <div className={styles.panel} onClick={(e) => e.stopPropagation()}>
                        <button className={styles.closeBtn} onClick={() => setSelectedTopic(null)}>×</button>

                        <h2 className={styles.panelTitle}>{selectedTopic}</h2>
                        <p className={styles.panelDescription}>
                           Details 
                        </p>

                        <div className={styles.panelSection}>
                            <h3>Courses</h3>
                            <ul>
                                <li>✔ Course 1</li>
                                <li>✔ Course 2</li>
                            </ul>
                        </div>

                        <div className={styles.panelSection}>
                            <h3>Articles</h3>
                            <ul>
                                <li>📄 Article 1</li>
                                <li>📄 Article 2</li>
                            </ul>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default RoadmapDetail;
