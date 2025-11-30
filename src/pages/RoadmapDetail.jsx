import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Circle, Book, Video, FileText } from 'lucide-react';
import { roadmaps } from '../data/roadmaps';
import styles from './RoadmapDetail.module.css';

const RoadmapDetail = () => {
    const { id } = useParams();
    const roadmap = roadmaps.find(r => r.id === id);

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
                {roadmap.levels.map((level, index) => (
                    <div key={level.id} className={styles.levelSection}>
                        <div className={styles.levelHeader}>
                            <div className={styles.levelBadge}>Level {index + 1}</div>
                            <h2 className={styles.levelTitle}>{level.title}</h2>
                        </div>

                        <div className={styles.topicsGrid}>
                            {level.topics.map((topic, i) => (
                                <div key={i} className={styles.topicCard}>
                                    <div className={styles.topicHeader}>
                                        <span className={styles.topicTitle}>{topic}</span>
                                        <Circle size={18} className={styles.statusIcon} />
                                    </div>
                                    <div className={styles.resources}>
                                        <button className={styles.resourceBtn} title="Course">
                                            <Video size={14} />
                                        </button>
                                        <button className={styles.resourceBtn} title="Article">
                                            <FileText size={14} />
                                        </button>
                                        <button className={styles.resourceBtn} title="Documentation">
                                            <Book size={14} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RoadmapDetail;
