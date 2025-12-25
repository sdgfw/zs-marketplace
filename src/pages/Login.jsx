import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useMarketplace } from '../context/MarketplaceContext';
import { ShoppingBag } from 'lucide-react';

const Login = () => {
    const { login } = useMarketplace();
    const navigate = useNavigate();

    const handleLogin = (provider) => {
        login(provider);
        navigate('/'); // Redirect to home after login
    };

    return (
        <div style={{
            minHeight: '80vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: '-2rem' // Verify visual centering
        }}>
            <div style={{
                background: 'white',
                padding: '3rem',
                borderRadius: '24px',
                boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                width: '100%',
                maxWidth: '400px',
                textAlign: 'center'
            }}>

                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
                    <div style={{ padding: '16px', borderRadius: '50%', background: 'rgba(108, 92, 231, 0.1)' }}>
                        <ShoppingBag size={40} color="var(--color-primary)" />
                    </div>
                </div>

                <h1 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>歡迎回來</h1>
                <p style={{ color: '#666', marginBottom: '2.5rem' }}>登入 Zs二手販賣部 開始您的交易</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                    {/* Google Button */}
                    <button
                        onClick={() => handleLogin('google')}
                        style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
                            padding: '14px', borderRadius: '12px', border: '1px solid #ddd', background: 'white',
                            fontSize: '1rem', fontWeight: '500', cursor: 'pointer', transition: 'all 0.2s',
                            color: '#333'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.background = '#f8f9fa'}
                        onMouseOut={(e) => e.currentTarget.style.background = 'white'}
                    >
                        <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" width="24" height="24" />
                        使用 Google 繼續
                    </button>

                    {/* Facebook Button */}
                    <button
                        onClick={() => handleLogin('facebook')}
                        style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
                            padding: '14px', borderRadius: '12px', border: 'none', background: '#1877F2',
                            fontSize: '1rem', fontWeight: '500', cursor: 'pointer', transition: 'all 0.2s',
                            color: 'white'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.opacity = '0.9'}
                        onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
                    >
                        <img src="https://www.svgrepo.com/show/475647/facebook-color.svg" alt="Facebook" width="24" height="24" style={{ filter: 'brightness(0) invert(1)' }} />
                        使用 Facebook 繼續
                    </button>

                </div>

                <div style={{ marginTop: '2rem', fontSize: '0.9rem', color: '#888' }}>
                    登入即代表您同意 <span style={{ color: 'var(--color-primary)', cursor: 'pointer' }}>服務條款</span> 與 <span style={{ color: 'var(--color-primary)', cursor: 'pointer' }}>隱私權政策</span>
                </div>

            </div>
        </div>
    );
};

export default Login;
