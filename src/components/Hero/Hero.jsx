import React from 'react';
import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero} style={{ paddingTop: '4rem' }}>
            <h1 className={styles.mainHeading}>
                Nothing<br />But Me
            </h1>

            <div className={styles.subContent}>
                <div className={styles.name}>Hafiz Yoosuf</div>
                <p className={styles.intro}>
                    A designer with a strong passion for <span className={styles.highlight}>motion design</span> and a keen interest in conveying ideas through dynamic visuals.
                    I am dedicated to optimizing visual design and usability (UI/UX) to ensure efficient use of resources and space, including leveraging AI tools like v0 to streamline UI/UX creation.
                    My focus is on creating intuitive, engaging, and resource-conscious designs that enhance user experiences.
                </p>
            </div>
        </section>
    );
}
