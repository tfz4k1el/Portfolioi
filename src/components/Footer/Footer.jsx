import React from 'react';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.column}>
                <div className={styles.label}>Connect</div>
                <a href="mailto:hafizyoosuf012@gmail.com" className={styles.link}>Email</a>
                <a href="https://www.linkedin.com/in/hafiz-yoosuf-348035325" className={styles.link}>LinkedIn</a>
                <a href="https://www.instagram.com/z4rchx/" className={styles.link}>Instagram</a>
            </div>

            <div className={styles.column}>
                <div className={styles.copyright}>
                    © {new Date().getFullYear()} Hafiz Yoosuf. <br />
                    Nothing Inspired.
                </div>
            </div>
        </footer>
    );
}
