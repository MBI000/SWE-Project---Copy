import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Map, LayoutDashboard, MessageSquare, Briefcase } from 'lucide-react';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import styles from './Navbar.module.css';

const Navbar = () => {
    return (
        <nav className={styles.navbar}>
            <div className="container flex justify-between items-center">
                <Link to="/" className={styles.logo}>
                    <BookOpen className={styles.icon} />
                    <span>SKillSynic</span>
                </Link>

                <div className={styles.links}>
                    <Link to="/roadmap" className={styles.link}>
                        <Map size={18} />
                        <span>Roadmap</span>
                    </Link>
                    <Link to="/resources" className={styles.link}>
                        <BookOpen size={18} />
                        <span>Resources</span>
                    </Link>
                    <Link to="/dashboard" className={styles.link}>
                        <LayoutDashboard size={18} />
                        <span>Dashboard</span>
                    </Link>
                    <Link to="/freelance" className={styles.link}>
                        <Briefcase size={18} />
                        <span>Freelance</span>
                    </Link>
                    <Link to="/community" className={styles.link}>
                        <MessageSquare size={18} />
                        <span>Community</span>
                    </Link>
                </div>

                <div className={styles.actions}>
                    <ThemeToggle />
                    <button className="btn btn-primary">Get Started</button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
