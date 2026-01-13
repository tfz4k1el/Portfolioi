import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Switch to scrolled mode after 50px of scrolling
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (e, id) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            // Offset for fixed header if needed, but since it floats, maybe minimal offset
            const yOffset = -100;
            const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    };

    return (
        <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
            <ul className={styles.navList}>
                <li className={styles.navItem}>
                    <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className={styles.navLink}>
                        About
                    </a>
                </li>
                <li className={styles.navItem}>
                    <a href="#portfolio" onClick={(e) => scrollToSection(e, 'portfolio')} className={styles.navLink}>
                        Portfolio
                    </a>
                </li>
                <li className={styles.navItem}>
                    <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className={styles.navLink}>
                        Contact
                    </a>
                </li>
                <li className={styles.navItem}>
                    <Link to="/blog" className={styles.navLink}>Blog</Link>
                </li>
            </ul>
        </nav>
    );
}
