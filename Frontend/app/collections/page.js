"use client";
import React from 'react';
import styles from './page.module.css';
import Link from 'next/link';
import Image from 'next/image';

const products = [
    {
        id: 1,
        name: "Oversized Tee",
        price: "$45",
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1964&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Cargo Pants",
        price: "$85",
        image: "https://images.unsplash.com/photo-1517438476312-10d79c077509?q=80&w=1887&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Street Hoodie",
        price: "$95",
        image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: 4,
        name: "Boxy Shirt",
        price: "$55",
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1888&auto=format&fit=crop"
    },
    {
        id: 5,
        name: "Denim Jacket",
        price: "$120",
        image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab5?q=80&w=1887&auto=format&fit=crop"
    },
    {
        id: 6,
        name: "Beanie",
        price: "$25",
        image: "https://images.unsplash.com/photo-1576063123142-3286393f3ec8?q=80&w=2070&auto=format&fit=crop"
    }
];

export default function Collections() {
    return (
        <main className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>All Collections</h1>
                <span className={styles.count}>{products.length} Items</span>
            </header>

            <div className={styles.grid}>
                {products.map((product) => (
                    <Link href={`/collections/${product.id}`} key={product.id} className={styles.card}>
                        <div className={styles.imageWrapper}>
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className={styles.productImage}
                            />
                        </div>
                        <div className={styles.info}>
                            <h3>{product.name}</h3>
                            <p>{product.price}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </main>
    );
}
