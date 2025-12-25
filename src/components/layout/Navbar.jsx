import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, PlusCircle, Home, ShoppingCart, User, LogOut } from 'lucide-react';
import Button from '../common/Button';
import { useMarketplace } from '../../context/MarketplaceContext';
import styles from './Navbar.module.css';

const Navbar = () => {
    const { cart, user, logout } = useMarketplace();
    const location = useLocation();
    const navigate = useNavigate();

    return (
        <nav className={styles.navbar}>
            <div className={styles.container}>
                <Link to="/" className={styles.logo}>
                    <ShoppingBag size={28} color="var(--color-primary)" />
                    <span>Zs<span className={styles.highlight}>二手販賣部</span></span>
                </Link>

                <div className={styles.links}>
                    <Link to="/" className={`${styles.link} ${location.pathname === '/' ? styles.active : ''}`}>
                        <Home size={20} />
                        瀏覽商品
                    </Link>

                    <div className={styles.separator}></div>

                    <Link to="/sell" className={styles.sellLink}>
                        <Button variant="primary">
                            <PlusCircle size={18} /> 我要販售
                        </Button>
                    </Link>

                    <Link to="/cart" className={styles.cartLink}>
                        <div className={styles.iconWrapper}>
                            <ShoppingCart size={24} />
                            {cart.length > 0 && <span className={styles.badge}>{cart.length}</span>}
                        </div>
                    </Link>

                    {/* User Auth Section */}
                    <div className={styles.separator}></div>

                    {user ? (
                        <Link to="/profile" style={{ textDecoration: 'none', color: 'inherit' }}>
                            <div
                                style={{
                                    display: 'flex', alignItems: 'center', gap: '12px',
                                    cursor: 'pointer', padding: '4px 8px', borderRadius: '30px',
                                    transition: 'background 0.2s'
                                }}
                                onMouseOver={(e) => e.currentTarget.style.background = '#f0f0f0'}
                                onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                            >
                                <img
                                    src={user.avatar}
                                    alt={user.name}
                                    style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover', border: '2px solid white', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}
                                />
                                <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>{user.name}</span>
                            </div>
                        </Link>
                    ) : (
                        <Button
                            variant="secondary"
                            onClick={() => navigate('/login')}
                            style={{ padding: '8px 20px', borderRadius: '50px', fontSize: '0.9rem' }}
                        >
                            <User size={18} /> 登入 / 註冊
                        </Button>
                    )}

                </div>
            </div>
        </nav>
    );
};

export default Navbar;
