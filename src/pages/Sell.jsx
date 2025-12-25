import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import Button from '../components/common/Button';

const Sell = () => {
    const { addProduct } = useMarketplace();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        price: '',
        category: '',
        condition: '二手',
        transaction: '寄送',
        description: '',
        image: null
    });
    const [preview, setPreview] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
                setFormData({ ...formData, image: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const clearImage = () => {
        setPreview(null);
        setFormData({ ...formData, image: null });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.title || !formData.price || !formData.category) return;

        // Default image if none uploaded
        const productToAdd = {
            ...formData,
            image: formData.image || 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&q=80&w=800'
        };

        addProduct(productToAdd);
        navigate('/');
    };

    const inputStyle = {
        width: '100%',
        padding: '12px',
        borderRadius: '12px',
        border: '1px solid #ddd',
        fontSize: '16px',
        marginTop: '6px',
        marginBottom: '16px',
        outline: 'none',
        transition: 'border-color 0.2s',
        backgroundColor: '#f9f9f9'
    };

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', paddingBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', textAlign: 'center' }}>刊登商品</h2>

            <form onSubmit={handleSubmit} style={{
                background: 'white',
                padding: '1.5rem',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-sm)'
            }}>

                {/* File Upload Section */}
                <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ fontWeight: '500', display: 'block', marginBottom: '8px' }}>商品圖片</label>

                    {!preview ? (
                        <div style={{ position: 'relative' }}>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    opacity: 0,
                                    cursor: 'pointer',
                                    zIndex: 2
                                }}
                            />
                            <div style={{
                                border: '2px dashed #ccc',
                                borderRadius: '16px',
                                padding: '3rem 1rem',
                                textAlign: 'center',
                                backgroundColor: '#f8f9fa',
                                color: '#666',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: '12px',
                                transition: 'all 0.2s'
                            }}>
                                <div style={{
                                    background: 'white',
                                    padding: '12px',
                                    borderRadius: '50%',
                                    boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
                                }}>
                                    <Upload size={24} color="var(--color-primary)" />
                                </div>
                                <span style={{ fontSize: '0.95rem' }}>點擊上傳或拍攝照片</span>
                            </div>
                        </div>
                    ) : (
                        <div style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', border: '1px solid #eee' }}>
                            <img
                                src={preview}
                                alt="Preview"
                                style={{ width: '100%', height: '300px', objectFit: 'cover', display: 'block' }}
                            />
                            <button
                                type="button"
                                onClick={clearImage}
                                style={{
                                    position: 'absolute',
                                    top: '12px',
                                    right: '12px',
                                    background: 'rgba(0,0,0,0.5)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '50%',
                                    width: '32px',
                                    height: '32px',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    cursor: 'pointer',
                                    backdropFilter: 'blur(4px)'
                                }}
                            >
                                <X size={18} />
                            </button>
                        </div>
                    )}
                </div>

                <div>
                    <label style={{ fontWeight: '500' }}>商品名稱</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        style={inputStyle}
                        placeholder="例如：復古底片相機"
                        required
                    />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                        <label style={{ fontWeight: '500' }}>價格 ($)</label>
                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            style={inputStyle}
                            placeholder="150"
                            required
                        />
                    </div>
                    <div>
                        <label style={{ fontWeight: '500' }}>分類</label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            style={{ ...inputStyle, backgroundColor: '#f9f9f9', appearance: 'none' }}
                            required
                        >
                            <option value="">請選擇...</option>
                            <option value="男女時尚">男女時尚</option>
                            <option value="美容保健">美容保健</option>
                            <option value="3C">3C</option>
                            <option value="休閒嗜好">休閒嗜好</option>
                            <option value="居家生活">居家生活</option>
                        </select>
                    </div>
                </div>

                {/* New Fields: Condition & Transaction */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                        <label style={{ fontWeight: '500' }}>商品狀況</label>
                        <select
                            name="condition"
                            value={formData.condition}
                            onChange={handleChange}
                            style={{ ...inputStyle, backgroundColor: '#f9f9f9', appearance: 'none' }}
                        >
                            <option value="二手">二手</option>
                            <option value="全新">全新</option>
                        </select>
                    </div>
                    <div>
                        <label style={{ fontWeight: '500' }}>交易方式</label>
                        <select
                            name="transaction"
                            value={formData.transaction}
                            onChange={handleChange}
                            style={{ ...inputStyle, backgroundColor: '#f9f9f9', appearance: 'none' }}
                        >
                            <option value="寄送">寄送</option>
                            <option value="面交">面交</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label style={{ fontWeight: '500' }}>商品描述</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        style={{ ...inputStyle, minHeight: '120px', resize: 'none', lineHeight: '1.5' }}
                        placeholder="請詳細描述商品狀況、使用痕跡等..."
                    />
                </div>

                <Button type="submit" variant="primary" style={{ width: '100%', marginTop: '0.5rem', padding: '16px', fontSize: '1.1rem' }}>
                    發布商品
                </Button>
            </form>
        </div>
    );
};

export default Sell;
