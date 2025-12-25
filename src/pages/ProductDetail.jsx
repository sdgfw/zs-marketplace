import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useMarketplace } from '../context/MarketplaceContext';
import Button from '../components/common/Button';
import { ArrowLeft, Share2, Heart, ShieldCheck, Tag, ShoppingCart, Gavel, CreditCard } from 'lucide-react';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { products, addToCart } = useMarketplace();
    const [product, setProduct] = useState(null);
    const [bidAmount, setBidAmount] = useState('');
    const [showBidForm, setShowBidForm] = useState(false);
    const [bidStatus, setBidStatus] = useState(null); // 'success', 'error'

    useEffect(() => {
        // Find product by ID (ensure type match)
        const found = products.find(p => p.id.toString() === id);
        if (found) {
            setProduct(found);
        } else {
            // Handle not found
        }
    }, [id, products]);

    if (!product) {
        return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>;
    }

    const handleBidSubmit = (e) => {
        e.preventDefault();
        if (!bidAmount) return;

        // Simulate bid logic
        setBidStatus('success');
        setTimeout(() => {
            setShowBidForm(false);
            setBidStatus(null);
            alert(`出價成功！賣家將會收到您的出價 $${bidAmount}`);
            setBidAmount('');
        }, 500);
    };

    const handleDirectBuy = () => {
        addToCart(product);
        navigate('/checkout');
    };

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', paddingBottom: '4rem' }}>

            {/* Back Button */}
            <button
                onClick={() => navigate(-1)}
                style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    background: 'none', border: 'none',
                    fontSize: '1rem', color: '#666',
                    marginBottom: '1rem', cursor: 'pointer'
                }}
            >
                <ArrowLeft size={20} /> 返回列表
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 50%) 1fr', gap: '3rem', alignItems: 'start' }}>

                {/* Left: Image Gallery */}
                <div style={{ background: 'white', padding: '1rem', borderRadius: '16px', boxShadow: 'var(--shadow-sm)' }}>
                    <div style={{ borderRadius: '12px', overflow: 'hidden', height: '400px', background: '#f8f9fa' }}>
                        <img
                            src={product.image}
                            alt={product.title}
                            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = 'https://via.placeholder.com/600x600?text=No+Image';
                            }}
                        />
                    </div>
                </div>

                {/* Right: Product Info */}
                <div>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <div style={{ display: 'flex', gap: '8px', marginBottom: '1rem' }}>
                            <span style={{ background: '#e0e7ff', color: '#4338ca', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>{product.category}</span>
                            <span style={{ background: product.condition === '全新' ? '#d1fae5' : '#f3f4f6', color: product.condition === '全新' ? '#059669' : '#4b5563', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>{product.condition}</span>
                        </div>

                        <h1 style={{ fontSize: '2rem', marginBottom: '1rem', lineHeight: '1.3' }}>{product.title}</h1>

                        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1rem', marginBottom: '2rem' }}>
                            <span style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>${product.price}</span>
                            <span style={{ color: '#666', paddingBottom: '8px' }}>/ {product.transaction}</span>
                        </div>

                        <p style={{ color: '#4b5563', lineHeight: '1.8', fontSize: '1.05rem', marginBottom: '2rem', whiteSpace: 'pre-line' }}>
                            {product.description}
                        </p>

                        {/* Actions */}
                        <div style={{ display: 'flex', gap: '1rem', flexDirection: 'column' }}>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <Button
                                    variant="primary" // Changed back to primary as it's the main action usually alongside buy now
                                    onClick={() => addToCart(product)}
                                    style={{ flex: 2, justifyContent: 'center', padding: '16px' }}
                                >
                                    <ShoppingCart size={20} /> 加入購物車
                                </Button>
                                <button
                                    style={{
                                        flex: 1,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                                        background: 'white', border: '1px solid #ddd', borderRadius: '50px',
                                        fontSize: '1rem', cursor: 'pointer', fontWeight: '600',
                                        transition: 'all 0.2s'
                                    }}
                                    onClick={() => alert('已加入收藏')}
                                >
                                    <Heart size={20} />
                                </button>
                                <button
                                    style={{
                                        flex: 1,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                                        background: 'white', border: '1px solid #ddd', borderRadius: '50px',
                                        fontSize: '1rem', cursor: 'pointer', fontWeight: '600'
                                    }}
                                >
                                    <Share2 size={20} />
                                </button>
                            </div>

                            {/* Direct Buy Button (Moved Here) */}
                            <Button
                                variant="danger" // Using danger/highlight variant for distinction or keep outline
                                onClick={handleDirectBuy}
                                style={{
                                    width: '100%', justifyContent: 'center', padding: '16px',
                                    fontSize: '1.1rem', fontWeight: 'bold',
                                    backgroundColor: '#ff7675', borderColor: '#ff7675' // Custom color for "Buy Now" often red/orange
                                }}
                            >
                                <CreditCard size={24} /> 直接購買
                            </Button>

                            {/* Make Offer Section */}
                            {!showBidForm ? (
                                <Button
                                    variant="secondary"
                                    onClick={() => setShowBidForm(true)}
                                    style={{ width: '100%', justifyContent: 'center', padding: '16px' }}
                                >
                                    <Gavel size={20} /> 我要出價 (議價)
                                </Button>
                            ) : (
                                <form onSubmit={handleBidSubmit} style={{
                                    background: '#f8f9fa', padding: '1.5rem', borderRadius: '12px',
                                    border: '1px solid #eee', marginTop: '1rem',
                                    animation: 'fadeIn 0.3s ease'
                                }}>
                                    <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>向賣家出價</h3>
                                    <div style={{ display: 'flex', gap: '1rem' }}>
                                        <input
                                            type="number"
                                            placeholder="輸入金額..."
                                            value={bidAmount}
                                            onChange={(e) => setBidAmount(e.target.value)}
                                            autoFocus
                                            style={{
                                                flex: 1, padding: '12px', borderRadius: '8px',
                                                border: '1px solid #ddd', fontSize: '1rem', outline: 'none'
                                            }}
                                        />
                                        <Button type="submit" style={{ padding: '0 24px' }}>確認</Button>
                                        <button
                                            type="button"
                                            onClick={() => setShowBidForm(false)}
                                            style={{
                                                padding: '0 16px', background: 'none', border: 'none',
                                                color: '#666', cursor: 'pointer', fontWeight: '500'
                                            }}
                                        >
                                            取消
                                        </button>
                                    </div>
                                    <p style={{ fontSize: '0.85rem', color: '#888', marginTop: '0.5rem' }}>
                                        出價不代表購買，賣家接受後您將收到通知。
                                    </p>
                                </form>
                            )}
                        </div>

                        <div style={{ marginTop: '2.5rem', padding: '1.5rem', background: '#f0fdf4', borderRadius: '12px', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <ShieldCheck size={32} color="#16a34a" />
                            <div>
                                <h4 style={{ color: '#15803d', marginBottom: '4px' }}>安心購保障</h4>
                                <p style={{ fontSize: '0.9rem', color: '#166534' }}>本平台提供款項託管服務，確認收貨後才會撥款給賣家。</p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
