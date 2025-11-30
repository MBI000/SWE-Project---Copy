import React from 'react';
import { Link } from 'react-router-dom';
import { Layout, Server, Brain, ArrowRight } from 'lucide-react';
import { roadmaps } from '../data/roadmaps';
import styles from './Roadmap.module.css';

const iconMap = {
    Layout: Layout,
    Server: Server,
    Brain: Brain
};

const Roadmap = () => {
    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <div className="text-center" style={{ marginBottom: '4rem' }}>
                <h1 className="text-2xl" style={{ marginBottom: '1rem' }}>Choose Your Path</h1>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                    Select a track to see the detailed curriculum, resources, and skill requirements.
                </p>
            </div>

            <div className={styles.grid}>
                {roadmaps.map((track) => {
                    const Icon = iconMap[track.icon];
                    return (
                        <div key={track.id} className={styles.card}>
                            <div className={styles.iconWrapper}>
                                <Icon size={32} />
                            </div>
                            <h2 className={styles.cardTitle}>{track.title}</h2>
                            <p className={styles.cardDescription}>{track.description}</p>

                            <div className={styles.levels}>
                                {track.levels.map((level, index) => (
                                    <div key={level.id} className={styles.levelItem}>
                                        <span className={styles.levelNumber}>{index + 1}</span>
                                        <span className={styles.levelTitle}>{level.title}</span>
                                    </div>
                                ))}
                            </div>

                            <Link to={`/roadmap/${track.id}`} className="btn btn-primary flex items-center justify-center gap-sm" style={{ width: '100%', marginTop: 'auto' }}>
                                View Roadmap <ArrowRight size={16} />
                            </Link>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Roadmap;
