import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <main style={{ flex: 1, padding: '2rem 1.5rem', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
                {children}
            </main>
            <footer style={{
                textAlign: 'center',
                padding: '2rem',
                borderTop: '1px solid rgba(0,0,0,0.05)',
                color: '#888',
                fontSize: '0.9rem'
            }}>
                © {new Date().getFullYear()} TCat Marketplace. All rights reserved.
            </footer>
        </div>
    );
};

export default Layout;
