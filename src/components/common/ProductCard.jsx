import React from 'react';
import { ShoppingCart, Tag, Truck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';  // Import hook
import Button from './Button';
import { useMarketplace } from '../../context/MarketplaceContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useMarketplace();
    const navigate = useNavigate(); // Hook for navigation

    // Handler for card click
    const handleCardClick = (e) => {
        // Prevent navigation if clicking the add to cart button directly
        if (e.target.closest('button')) return;
        navigate(`/product/${product.id}`);
    };

    return (
        <div
            className="product-card"
            onClick={handleCardClick} // Add click handler
            style={{ cursor: 'pointer' }} // Show pointer cursor
        >
            <div style={{ position: 'relative', height: '220px', background: '#f0f0f0' }}>
                <img
                    src={product.image}
                    alt={product.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://via.placeholder.com/400x300?text=No+Image';
                    }}
                />
                {/* Category Tag */}
                <div style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    background: 'rgba(255,255,255,0.9)',
                    padding: '4px 10px',
                    borderRadius: '20px',
                    fontSize: '0.75rem',
                    fontWeight: 'bold',
                    color: '#333',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                    {product.category}
                </div>

                {/* Condition Tag */}
                <div style={{
                    position: 'absolute',
                    bottom: '10px',
                    left: '10px',
                    background: product.condition === '全新' ? '#00b894' : '#636e72',
                    color: 'white',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    fontSize: '0.7rem',
                    fontWeight: '600'
                }}>
                    {product.condition}
                </div>
            </div>

            <div style={{ padding: '1rem' }}>
                <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem', color: '#1a1a1a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {product.title}
                </h3>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.5rem', fontSize: '0.8rem', color: '#888' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                        <Truck size={12} /> {product.transaction}
                    </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                    <span style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--color-primary)' }}>
                        ${product.price}
                    </span>
                    <Button onClick={(e) => {
                        e.stopPropagation(); // Stop bubble so card click doesn't trigger
                        addToCart(product);
                    }} style={{ padding: '6px 14px', fontSize: '0.85rem' }}>
                        +
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
