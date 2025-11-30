import React, { useEffect, useState } from 'react';
import styles from './ThemeToggle.module.css';

const ThemeToggle = () => {
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
    };

    return (
        <div className={styles.toggleWrapper}>
            <input
                type="checkbox"
                id="theme-toggle"
                className={styles.toggleInput}
                checked={theme === 'dark'}
                onChange={toggleTheme}
            />
            <label htmlFor="theme-toggle" className={styles.toggleLabel}>
                <div className={styles.toggleBackground}>
                    <div className={styles.cloud}></div>
                    <div className={styles.cloud}></div>
                    <div className={styles.star}></div>
                    <div className={styles.star}></div>
                    <div className={styles.star}></div>
                </div>
                <div className={styles.toggleCircle}>
                    <div className={styles.crater}></div>
                    <div className={styles.crater}></div>
                    <div className={styles.crater}></div>
                </div>
            </label>
        </div>
    );
};

export default ThemeToggle;
