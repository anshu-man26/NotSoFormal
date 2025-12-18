import React from 'react';
import styles from './page.module.css';
import Image from 'next/image';

const dummyBrands = [
    { name: "Brand 1", image: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=400&auto=format&fit=crop&q=60" }, // Logo-ish
    { name: "Brand 2", image: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=400&auto=format&fit=crop&q=60" },
    { name: "Brand 3", image: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=400&auto=format&fit=crop&q=60" },
    { name: "Brand 4", image: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=400&auto=format&fit=crop&q=60" },
    { name: "Brand 5", image: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=400&auto=format&fit=crop&q=60" },
    { name: "Brand 6", image: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=400&auto=format&fit=crop&q=60" },
    // Reuse same image for demo purposes or random ones, keeping it simple as requested
];

// Duplicate for loop
const brands = [...dummyBrands, ...dummyBrands, ...dummyBrands];

export default function Collabs() {
    return (
        <main className={styles.container}>
            <h1 className={styles.title}>Our Collaborations</h1>

            <div className={styles.marqueeWrapper}>
                <div className={styles.track}>
                    {brands.map((brand, index) => (
                        <div key={index} className={styles.brandItem}>
                            <div className={styles.imageWrapper}>
                                <Image
                                    src={brand.image}
                                    alt={brand.name}
                                    width={150}
                                    height={80}
                                    className={styles.brandImage}
                                />
                            </div>
                            <span className={styles.brandName}>{brand.name}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className={styles.cta}>
                <p className={styles.ctaText}>Want to create something iconic together?</p>
                <button className={styles.contactBtn}>Get in Touch</button>
            </div>
        </main>
    );
}
