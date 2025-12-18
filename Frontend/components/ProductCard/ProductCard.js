import React from 'react';
import styles from './ProductCard.module.css';
import Image from 'next/image';
import Link from 'next/link';

const ProductCard = ({ product }) => {
    return (
        <div className={styles.card}>
            <div className={styles.imageWrapper}>
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className={styles.image}
                />
                <div className={styles.overlay}>
                    <button className={styles.quickViewBtn}>Quick View</button>
                </div>
            </div>
            <div className={styles.details}>
                <h3 className={styles.name}>{product.name}</h3>
                <p className={styles.price}>${product.price}</p>
            </div>
            <Link href={`/collections/${product.id}`} className={styles.link}></Link>
        </div>
    );
};

export default ProductCard;
