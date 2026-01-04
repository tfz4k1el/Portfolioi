import React from 'react';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.column}>
                <div className={styles.label}>Connect</div>
                <a href="mailto:hafiz@example.com" className={styles.link}>Email</a>
                <a href="#" className={styles.link}>LinkedIn</a>
                <a href="#" className={styles.link}>Instagram</a>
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
