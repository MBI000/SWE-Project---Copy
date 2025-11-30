import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.content}>
                    <div className={styles.brand}>
                        <h3>SKillSynic</h3>
                        <p>Your structured path to tech mastery.</p>
                    </div>
                    <div className={styles.links}>
                        <div className={styles.column}>
                            <h4>Platform</h4>
                            <a href="#">Roadmap</a>
                            <a href="#">Resources</a>
                            <a href="#">Pricing</a>
                        </div>
                        <div className={styles.column}>
                            <h4>Community</h4>
                            <a href="#">Discord</a>
                            <a href="#">Twitter</a>
                            <a href="#">Blog</a>
                        </div>
                    </div>
                </div>
                <div className={styles.copyright}>
                    &copy; {new Date().getFullYear()} CS Path. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
