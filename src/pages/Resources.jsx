import React, { useState } from 'react';
import { Search, Filter, ExternalLink, Video, BookOpen, Globe } from 'lucide-react';
import { resources } from '../data/resources';
import styles from './Resources.module.css';

const Resources = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState('All');

    const filteredResources = resources.filter(resource => {
        const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
        const matchesFilter = filter === 'All' || resource.type === filter;
        return matchesSearch && matchesFilter;
    });

    const types = ['All', ...new Set(resources.map(r => r.type))];

    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <div className={styles.header}>
                <h1 className="text-2xl">Learning Resources</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Curated content from trusted global sources.</p>
            </div>

            <div className={styles.controls}>
                <div className={styles.searchWrapper}>
                    <Search size={20} className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Search resources..."
                        className={styles.searchInput}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className={styles.filters}>
                    {types.map(type => (
                        <button
                            key={type}
                            className={`${styles.filterBtn} ${filter === type ? styles.active : ''}`}
                            onClick={() => setFilter(type)}
                        >
                            {type}
                        </button>
                    ))}
                </div>
            </div>

            <div className={styles.grid}>
                {filteredResources.map(resource => (
                    <div key={resource.id} className={styles.card}>
                        <div className={styles.cardHeader}>
                            <span className={styles.typeBadge}>{resource.type}</span>
                            <a href={resource.url} target="_blank" rel="noopener noreferrer" className={styles.linkBtn}>
                                <ExternalLink size={16} />
                            </a>
                        </div>
                        <h3 className={styles.cardTitle}>{resource.title}</h3>
                        <p className={styles.platform}>{resource.platform}</p>
                        <div className={styles.tags}>
                            {resource.tags.map(tag => (
                                <span key={tag} className={styles.tag}>#{tag}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Resources;
