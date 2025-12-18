import React from 'react';

export default function Policy() {
    return (
        <main style={{ padding: '120px 20px', maxWidth: '800px', margin: '0 auto', minHeight: '80vh' }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '40px', textTransform: 'uppercase', textAlign: 'center' }}>Policies</h1>

            <section style={{ marginBottom: '40px' }}>
                <h2 style={{ color: 'var(--accent)', marginBottom: '15px' }}>Returns & Exchanges</h2>
                <p style={{ lineHeight: '1.6', opacity: 0.8 }}>
                    We want you to love what you wear. If it doesn't fit the vibe, you have 14 days to return it.
                    Items must be unworn and in original condition.
                </p>
            </section>

            <section style={{ marginBottom: '40px' }}>
                <h2 style={{ color: 'var(--accent)', marginBottom: '15px' }}>Shipping</h2>
                <p style={{ lineHeight: '1.6', opacity: 0.8 }}>
                    We ship worldwide. Standard shipping takes 5-7 business days. Express options available at checkout.
                </p>
            </section>

            <section>
                <h2 style={{ color: 'var(--accent)', marginBottom: '15px' }}>Privacy</h2>
                <p style={{ lineHeight: '1.6', opacity: 0.8 }}>
                    Your data is safe with us. We don't sell your info to anyone. Period.
                </p>
            </section>
        </main>
    );
}
