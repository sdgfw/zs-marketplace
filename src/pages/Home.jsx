import React, { useState, useMemo } from 'react';
import { Filter, ChevronDown, SlidersHorizontal, MapPin, Search, X } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import ProductCard from '../components/common/ProductCard';
import Button from '../components/common/Button';

const CATEGORIES = ['全部', '男女時尚', '美容保健', '3C', '休閒嗜好', '居家生活'];
const SORT_OPTIONS = [
    { label: '最佳匹配', value: 'best' },
    { label: '近期刊登', value: 'newest' },
    { label: '價位: 高到低', value: 'price_desc' },
    { label: '價位: 低到高', value: 'price_asc' },
];

const Home = () => {
    const { products } = useMarketplace();

    // -- State --
    const [activeCategory, setActiveCategory] = useState('全部');
    const [searchQuery, setSearchQuery] = useState(''); // New Search State
    const [sortBy, setSortBy] = useState('best');

    // Filters State
    const [showFilters, setShowFilters] = useState(false);
    const [conditionFilter, setConditionFilter] = useState('all'); // all, new, used
    const [transactionFilter, setTransactionFilter] = useState('all'); // all, shipping, meetup

    // -- Filtering Logic --
    const filteredProducts = useMemo(() => {
        let result = [...products];

        // 1. Search Query (Priority)
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            result = result.filter(p =>
                p.title.toLowerCase().includes(query) ||
                p.description.toLowerCase().includes(query) ||
                p.category.toLowerCase().includes(query)
            );
        }

        // 2. Category Filter
        if (activeCategory !== '全部') {
            result = result.filter(p => p.category === activeCategory);
        }

        // 3. Condition Filter
        if (conditionFilter !== 'all') {
            const conditionMap = { new: '全新', used: '二手' };
            result = result.filter(p => p.condition === conditionMap[conditionFilter]);
        }

        // 4. Transaction Filter
        if (transactionFilter !== 'all') {
            const transMap = { shipping: '寄送', meetup: '面交' };
            result = result.filter(p => p.transaction === transMap[transactionFilter]);
        }

        // 5. Sorting
        switch (sortBy) {
            case 'price_desc':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'price_asc':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'newest':
                result.sort((a, b) => b.id - a.id);
                break;
            case 'best':
            default:
                break;
        }

        return result;
    }, [products, activeCategory, searchQuery, sortBy, conditionFilter, transactionFilter]);

    return (
        <div>
            {/* Search & Hero Section */}
            <header style={{
                padding: '2rem 1.5rem',
                background: 'linear-gradient(135deg, rgba(108, 92, 231, 0.1) 0%, rgba(0, 206, 201, 0.1) 100%)',
                borderRadius: 'var(--radius-lg)',
                marginBottom: '2rem',
                textAlign: 'center'
            }}>
                <h1 style={{
                    fontSize: '2rem',
                    marginBottom: '1.5rem',
                    background: 'linear-gradient(to right, #6c5ce7, #00cec9)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontWeight: '800'
                }}>
                    發掘獨特的二手寶藏
                </h1>

                {/* Search Bar */}
                <div style={{ position: 'relative', maxWidth: '600px', margin: '0 auto' }}>
                    <Search size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#888' }} />
                    <input
                        type="text"
                        placeholder="搜尋商品、分類..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '16px 48px',
                            borderRadius: '50px',
                            border: '2px solid transparent',
                            outline: 'none',
                            fontSize: '1rem',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                            transition: 'all 0.2s'
                        }}
                        onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
                        onBlur={(e) => e.target.style.borderColor = 'transparent'}
                    />
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery('')}
                            style={{
                                position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)',
                                background: '#eee', border: 'none', borderRadius: '50%',
                                width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                cursor: 'pointer', color: '#666'
                            }}
                        >
                            <X size={14} />
                        </button>
                    )}
                </div>
            </header>

            {/* Sticky Navigation & Filter Bar */}
            <div style={{ position: 'sticky', top: '70px', zIndex: 90, background: '#f8f9fa', paddingBottom: '1rem', margin: '0 -1.5rem', padding: '0 1.5rem 1rem 1.5rem' }}>

                {/* Category Tabs */}
                <div style={{
                    display: 'flex',
                    overflowX: 'auto',
                    gap: '12px',
                    paddingBottom: '12px',
                    marginBottom: '1rem',
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none'
                }}>
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            style={{
                                padding: '8px 16px',
                                borderRadius: '20px',
                                whiteSpace: 'nowrap',
                                border: activeCategory === cat ? '2px solid var(--color-primary)' : '1px solid #ddd',
                                background: activeCategory === cat ? 'var(--color-primary)' : 'white',
                                color: activeCategory === cat ? 'white' : '#666',
                                fontWeight: '500',
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                            }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Filter Toolbar */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '12px',
                    background: 'white',
                    padding: '12px',
                    borderRadius: '12px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
                }}>

                    {/* Left: Sort */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            style={{
                                padding: '8px 12px',
                                borderRadius: '8px',
                                border: '1px solid #eee',
                                fontSize: '0.9rem',
                                outline: 'none',
                                cursor: 'pointer',
                                backgroundColor: '#fff'
                            }}
                        >
                            {SORT_OPTIONS.map(opt => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                    </div>

                    {/* Right: Advanced Filters Toggle */}
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            border: 'none',
                            background: showFilters ? 'rgba(108, 92, 231, 0.1)' : 'transparent',
                            color: showFilters ? 'var(--color-primary)' : '#666',
                            padding: '8px 12px',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: '500'
                        }}
                    >
                        <SlidersHorizontal size={18} />
                        篩選條件
                    </button>
                </div>

                {/* Expandable Advanced Filters */}
                {showFilters && (
                    <div style={{
                        marginTop: '1rem',
                        background: 'white',
                        padding: '1.5rem',
                        borderRadius: '12px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                        animation: 'fadeIn 0.3s ease'
                    }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>

                            {/* Condition */}
                            <div>
                                <h4 style={{ marginBottom: '0.5rem', fontSize: '0.9rem', color: '#888' }}>商品狀況</h4>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    {['all', 'new', 'used'].map(type => {
                                        const labels = { all: '全部', new: '全新', used: '二手' };
                                        return (
                                            <button
                                                key={type}
                                                onClick={() => setConditionFilter(type)}
                                                style={{
                                                    padding: '6px 14px',
                                                    borderRadius: '6px',
                                                    border: conditionFilter === type ? '1px solid var(--color-primary)' : '1px solid #eee',
                                                    background: conditionFilter === type ? 'rgba(108, 92, 231, 0.05)' : 'white',
                                                    color: conditionFilter === type ? 'var(--color-primary)' : '#666',
                                                    cursor: 'pointer',
                                                    fontSize: '0.9rem'
                                                }}
                                            >
                                                {labels[type]}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Transaction */}
                            <div>
                                <h4 style={{ marginBottom: '0.5rem', fontSize: '0.9rem', color: '#888' }}>交易方式</h4>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    {['all', 'shipping', 'meetup'].map(type => {
                                        const labels = { all: '全部', shipping: '寄送', meetup: '面交' };
                                        return (
                                            <button
                                                key={type}
                                                onClick={() => setTransactionFilter(type)}
                                                style={{
                                                    padding: '6px 14px',
                                                    borderRadius: '6px',
                                                    border: transactionFilter === type ? '1px solid var(--color-primary)' : '1px solid #eee',
                                                    background: transactionFilter === type ? 'rgba(108, 92, 231, 0.05)' : 'white',
                                                    color: transactionFilter === type ? 'var(--color-primary)' : '#666',
                                                    cursor: 'pointer',
                                                    fontSize: '0.9rem'
                                                }}
                                            >
                                                {labels[type]}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Nearby Mock */}
                            <div>
                                <h4 style={{ marginBottom: '0.5rem', fontSize: '0.9rem', color: '#888' }}>地區</h4>
                                <button style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '6px 14px', borderRadius: '6px', border: '1px solid #eee', background: 'white', color: '#666', cursor: 'not-allowed' }}>
                                    <MapPin size={14} /> 附近 (請開啟定位)
                                </button>
                            </div>

                        </div>
                    </div>
                )}
            </div>

            {/* Product Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))',
                gap: '1.5rem',
                marginTop: '1rem'
            }}>
                {filteredProducts.length > 0 ? (
                    filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))
                ) : (
                    <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '4rem 0', color: '#999' }}>
                        {searchQuery ? (
                            <>
                                <Search size={48} style={{ marginBottom: '1rem', opacity: 0.2 }} />
                                <p>找不到與 "{searchQuery}" 相關的商品</p>
                            </>
                        ) : (
                            <p>沒有找到符合條件的商品</p>
                        )}
                        <Button
                            variant="outline"
                            onClick={() => {
                                setActiveCategory('全部');
                                setSearchQuery('');
                                setConditionFilter('all');
                                setTransactionFilter('all');
                            }}
                            style={{ marginTop: '1rem' }}
                        >
                            清除所有篩選
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
