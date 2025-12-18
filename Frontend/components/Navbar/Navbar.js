"use client";
import React, { useState, useEffect } from 'react';
import styles from './Navbar.module.css';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { cartCount } = useCart();

    // Ensure cartCount is only displayed after client hydration
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    // Close menu when route changes (optional optimization, but good for UX)
    const closeMenu = () => setMobileMenuOpen(false);

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            <div className={styles.logo}>
                <Link href="/" onClick={closeMenu}>NotSoFormal</Link>
            </div>

            <button
                className={`${styles.hamburger} ${mobileMenuOpen ? styles.active : ''}`}
                onClick={toggleMenu}
                aria-label="Toggle navigation"
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

            <ul className={`${styles.navLinks} ${mobileMenuOpen ? styles.open : ''}`}>
                <li><Link href="/collections" onClick={closeMenu}>Collections</Link></li>
                <li><Link href="/collabs" onClick={closeMenu}>Collabs</Link></li>
                <li><Link href="/team" onClick={closeMenu}>Team</Link></li>
                <li><Link href="/policy" onClick={closeMenu}>Policy</Link></li>
                <li>
                    <Link href="/cart" className={styles.cartLink} onClick={closeMenu}>
                        Bag {mounted && cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
                    </Link>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;
