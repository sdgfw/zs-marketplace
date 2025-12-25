import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import Button from '../components/common/Button';

const Cart = () => {
    const { cart, removeFromCart, cartTotal } = useMarketplace();
    const navigate = useNavigate();

    if (cart.length === 0) {
        return (
            <div style={{ textAlign: 'center', padding: '4rem 0' }}>
                <h2>您的購物車是空的</h2>
                <p style={{ color: '#666', margin: '1rem 0' }}>看起來您還沒加入任何東西。</p>
                <Button onClick={() => navigate('/')}>去逛逛</Button>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>購物車</h2>

            <div style={{ display: 'grid', gap: '1.5rem' }}>
                {cart.map((item, index) => (
                    <div key={`${item.id}-${index}`} style={{
                        display: 'flex',
                        gap: '1.5rem',
                        background: 'white',
                        padding: '1.5rem',
                        borderRadius: '12px',
                        alignItems: 'center',
                        boxShadow: 'var(--shadow-sm)'
                    }}>
                        <img
                            src={item.image}
                            alt={item.title}
                            style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }}
                        />

                        <div style={{ flex: 1 }}>
                            <h3 style={{ fontSize: '1.1rem' }}>{item.title}</h3>
                            <p style={{ color: '#888', fontSize: '0.9rem' }}>{item.category}</p>
                        </div>

                        <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>${item.price}</div>

                        <button
                            onClick={() => removeFromCart(item.id)}
                            style={{
                                background: '#fee2e2',
                                color: '#ef4444',
                                border: 'none',
                                padding: '8px',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                display: 'flex', alignItems: 'center'
                            }}
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>
                ))}
            </div>

            <div style={{
                marginTop: '3rem',
                background: 'white',
                padding: '2rem',
                borderRadius: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: '0 -4px 20px rgba(0,0,0,0.05)'
            }}>
                <div>
                    <span style={{ color: '#666' }}>總金額</span>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                        ${cartTotal}
                    </div>
                </div>
                <Button onClick={() => navigate('/checkout')} variant="primary" style={{ padding: '12px 32px', fontSize: '1.1rem' }}>
                    前往結帳
                </Button>
            </div>
        </div>
    );
};

export default Cart;
