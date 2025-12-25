import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { Camera, Edit2, Package, User as UserIcon, LogOut, Check } from 'lucide-react';
import Button from '../components/common/Button';
import ProductCard from '../components/common/ProductCard';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
    const { user, userProducts, updateUser, logout } = useMarketplace();
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        bio: user?.bio || '',
        avatar: user?.avatar || ''
    });

    if (!user) {
        navigate('/login');
        return null;
    }

    const handleEditToggle = () => {
        if (isEditing) {
            // Save changes
            updateUser(formData);
            setIsEditing(false);
        } else {
            setFormData({ name: user.name, bio: user.bio, avatar: user.avatar });
            setIsEditing(true);
        }
    };

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData({ ...formData, avatar: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', paddingBottom: '4rem' }}>

            {/* Profile Header Card */}
            <div style={{
                background: 'white',
                borderRadius: '24px',
                padding: '2.5rem',
                boxShadow: 'var(--shadow-sm)',
                marginBottom: '3rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                position: 'relative'
            }}>

                <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
                    <img
                        src={isEditing ? formData.avatar : user.avatar}
                        alt={user.name}
                        style={{
                            width: '120px',
                            height: '120px',
                            borderRadius: '50%',
                            objectFit: 'cover',
                            border: '4px solid white',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                        }}
                    />
                    {isEditing && (
                        <label style={{
                            position: 'absolute',
                            bottom: '0',
                            right: '0',
                            background: 'var(--color-primary)',
                            borderRadius: '50%',
                            width: '36px',
                            height: '36px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            color: 'white'
                        }}>
                            <Camera size={18} />
                            <input type="file" accept="image/*" onChange={handleAvatarChange} style={{ display: 'none' }} />
                        </label>
                    )}
                </div>

                {isEditing ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%', maxWidth: '400px', alignItems: 'center' }}>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            style={{ fontSize: '1.5rem', fontWeight: 'bold', textAlign: 'center', padding: '8px', border: '1px solid #ddd', borderRadius: '8px', width: '100%' }}
                        />
                        <textarea
                            value={formData.bio}
                            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                            placeholder="輸入您的自我介紹..."
                            style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', minHeight: '80px', resize: 'none' }}
                        />
                    </div>
                ) : (
                    <>
                        <h1 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{user.name}</h1>
                        <p style={{ color: '#666', maxWidth: '500px', textAlign: 'center', lineHeight: '1.6' }}>
                            {user.bio || '這位使用者很懶，還沒有寫下自我介紹。'}
                        </p>
                    </>
                )}

                <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                    <Button
                        variant={isEditing ? 'primary' : 'outline'}
                        onClick={handleEditToggle}
                        style={{ padding: '10px 24px' }}
                    >
                        {isEditing ? <><Check size={18} /> 儲存變更</> : <><Edit2 size={18} /> 編輯個人資料</>}
                    </Button>

                    {!isEditing && (
                        <Button variant="danger" onClick={() => { logout(); navigate('/'); }} style={{ padding: '10px 24px', background: '#ffe5e5', color: '#d63031', border: 'none' }}>
                            <LogOut size={18} /> 登出
                        </Button>
                    )}
                </div>

            </div>

            {/* User's Products Section */}
            <div style={{ padding: '0 1rem' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Package color="var(--color-primary)" />
                    我的販售商品
                </h2>

                {userProducts.length > 0 ? (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                        gap: '2rem'
                    }}>
                        {userProducts.map(product => (
                            <div key={product.id} style={{ position: 'relative' }}>
                                <ProductCard product={product} />
                                <div style={{ position: 'absolute', top: '10px', left: '10px', background: 'rgba(0,0,0,0.7)', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem' }}>
                                    販售中
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div style={{ textAlign: 'center', padding: '4rem 0', background: '#f9f9f9', borderRadius: '16px' }}>
                        <p style={{ color: '#888', marginBottom: '1rem' }}>您目前沒有正在販售的商品</p>
                        <Button onClick={() => navigate('/sell')}>立即刊登商品</Button>
                    </div>
                )}
            </div>

        </div>
    );
};

export default Profile;
