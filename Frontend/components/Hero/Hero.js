import React from 'react';
import styles from './Hero.module.css';
import Link from 'next/link';

const Hero = () => {
    return (
        <section className={styles.hero}>
            <div className={styles.overlay}></div>
            <div className={styles.content}>
                <h1 className={styles.title}>
                    WEAR YOUR <span className={styles.highlight}>CONFIDENCE</span>
                </h1>
                <p className={styles.subtitle}>Neither Basic • Nor Boring</p>
                <div className={styles.ctaGroup}>
                    <Link href="/collections" className={`${styles.btn} ${styles.btnPrimary}`}>
                        Shop Now
                    </Link>
                    <Link href="/collections" className={`${styles.btn} ${styles.btnSecondary}`}>
                        View Collections
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Hero;
