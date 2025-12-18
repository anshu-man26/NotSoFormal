"use client";
import React, { useState } from 'react';
import styles from './page.module.css';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';

// Dummy data (in a real app, fetch based on params.id)
const product = {
    id: 1,
    name: 'Oversized Tee',
    price: 45,
    description: 'The ultimate oversized tee for your daily rotation. Heavyweight cotton, boxy fit, and built to last. Wear it with confidence.',
    images: [
        'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1964&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1887&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL']
};

export default function ProductDetail({ params }) {
    const [selectedSize, setSelectedSize] = useState('M');
    const [mainImage, setMainImage] = useState(product.images[0]);
    const { addToCart } = useCart();
    const router = useRouter();

    const handleAddToCart = () => {
        addToCart(product, selectedSize);
        // Optional: Open cart or toast notification, for now redirect/push
        router.push('/cart');
    };

    return (
        <section className={styles.container}>
            <div className={styles.gallery}>
                <div className={styles.mainImageWrapper}>
                    <Image src={mainImage} alt={product.name} fill className={styles.mainImage} />
                </div>
                <div className={styles.thumbnails}>
                    {product.images.map((img, index) => (
                        <div key={index} className={`${styles.thumbnail} ${mainImage === img ? styles.activeThumb : ''}`} onClick={() => setMainImage(img)}>
                            <Image src={img} alt="Thumbnail" width={80} height={80} className={styles.thumbImg} />
                        </div>
                    ))}
                </div>
            </div>
            <div className={styles.info}>
                <h1 className={styles.title}>{product.name}</h1>
                <p className={styles.price}>${product.price}</p>
                <div className={styles.divider}></div>
                <p className={styles.description}>{product.description}</p>

                <div className={styles.options}>
                    <span>Size:</span>
                    <div className={styles.sizes}>
                        {product.sizes.map(size => (
                            <button
                                key={size}
                                className={`${styles.sizeBtn} ${selectedSize === size ? styles.selectedSize : ''}`}
                                onClick={() => setSelectedSize(size)}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>

                <button className={styles.addToCartBtn} onClick={handleAddToCart}>Add to Cart</button>
            </div>
        </section>
    );
}
