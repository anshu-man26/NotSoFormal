"use client";
import React from 'react';
import styles from './page.module.css';

export default function Checkout() {
    return (
        <main className={styles.container}>
            <div className={styles.wrapper}>
                <h1 className={styles.title}>Checkout</h1>
                <p className={styles.message}>This is a demo checkout. In a real app, this would integrate with Stripe/Razorpay.</p>

                <form className={styles.form}>
                    <div className={styles.group}>
                        <input type="email" placeholder="Email" className={styles.input} />
                    </div>
                    <div className={styles.row}>
                        <input type="text" placeholder="First Name" className={styles.input} />
                        <input type="text" placeholder="Last Name" className={styles.input} />
                    </div>
                    <div className={styles.group}>
                        <input type="text" placeholder="Address" className={styles.input} />
                    </div>
                    <button type="button" className={styles.payBtn}>Pay Now</button>
                </form>
            </div>
        </main>
    );
}
