import React from 'react';
import styles from './Footer.module.css';
import Link from 'next/link';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.content}>
                <div className={styles.brand}>
                    <h2>NotSoFormal</h2>
                    <p>Wear Your Confidence</p>
                </div>
                <div className={styles.links}>
                    <h3>Quick Links</h3>
                    <ul>
                        <li><Link href="/collections">Collections</Link></li>
                        <li><Link href="/about">About Us</Link></li>
                        <li><Link href="/contact">Contact</Link></li>
                        <li><Link href="/policy">Policy</Link></li>
                    </ul>
                </div>
                <div className={styles.socials}>
                    <h3>Follow Us</h3>
                    <ul>
                        <li><a href="#" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                        <li><a href="#" target="_blank" rel="noopener noreferrer">Twitter</a></li>
                        <li><a href="#" target="_blank" rel="noopener noreferrer">Facebook</a></li>
                    </ul>
                </div>
                <div className={styles.newsletter}>
                    <h3>Stay in the Loop</h3>
                    <form>
                        <input type="email" placeholder="Enter your email" />
                        <button type="submit">Subscribe</button>
                    </form>
                </div>
            </div>
            <div className={styles.copyright}>
                <p>&copy; {new Date().getFullYear()} Not So Formal. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
