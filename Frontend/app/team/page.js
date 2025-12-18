import React from 'react';

export default function Team() {
    return (
        <main style={{ padding: '120px 20px', textAlign: 'center', minHeight: '80vh' }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '20px', textTransform: 'uppercase' }}>The Team</h1>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', marginTop: '40px', flexWrap: 'wrap' }}>
                <div style={{ background: '#1e1e1e', padding: '40px', borderRadius: '10px' }}>
                    <h3 style={{ fontSize: '1.5rem', color: 'var(--accent)' }}>Anshuman Singh</h3>
                    <p>Founder & Creative Director</p>
                </div>
                <div style={{ background: '#1e1e1e', padding: '40px', borderRadius: '10px' }}>
                    <h3 style={{ fontSize: '1.5rem', color: 'var(--accent)' }}>Design Team</h3>
                    <p>The Visionaries</p>
                </div>
            </div>
        </main>
    );
}
