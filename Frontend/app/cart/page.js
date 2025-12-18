"use client";
import React from 'react';
import { useCart } from '@/context/CartContext';
import styles from './page.module.css';
import Image from 'next/image';
import Link from 'next/link';

export default function Cart() {
    const { cart, removeFromCart, cartTotal } = useCart();

    if (cart.length === 0) {
        return (
            <main className={styles.emptyCart}>
                <h1>Your Cart is Empty</h1>
                <Link href="/collections" className={styles.shopBtn}>Start Shopping</Link>
            </main>
        );
    }

    return (
        <main className={styles.container}>
            <h1 className={styles.title}>Your Bag</h1>
            <div className={styles.content}>
                <div className={styles.items}>
                    {cart.map((item, index) => (
                        <div key={`${item.id}-${item.selectedSize}`} className={styles.item}>
                            <div className={styles.imageWrapper}>
                                <Image src={item.image || item.images[0]} alt={item.name} width={100} height={100} className={styles.image} />
                            </div>
                            <div className={styles.details}>
                                <h3>{item.name}</h3>
                                <p className={styles.meta}>Size: {item.selectedSize} | Qty: {item.quantity}</p>
                                <p className={styles.price}>${item.price * item.quantity}</p>
                            </div>
                            <button className={styles.removeBtn} onClick={() => removeFromCart(item.id, item.selectedSize)}>×</button>
                        </div>
                    ))}
                </div>
                <div className={styles.summary}>
                    <h2>Summary</h2>
                    <div className={styles.row}>
                        <span>Subtotal</span>
                        <span>${cartTotal}</span>
                    </div>
                    <div className={styles.row}>
                        <span>Shipping</span>
                        <span>Calculated at checkout</span>
                    </div>
                    <div className={styles.divider}></div>
                    <div className={styles.totalRow}>
                        <span>Total</span>
                        <span>${cartTotal}</span>
                    </div>
                    <Link href="/checkout" className={styles.checkoutBtnBlock}>Checkout</Link>
                </div>
            </div>
        </main>
    );
}
