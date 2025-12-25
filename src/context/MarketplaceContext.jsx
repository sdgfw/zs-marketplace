import React, { createContext, useContext, useState } from 'react';

const MarketplaceContext = createContext();

export const useMarketplace = () => useContext(MarketplaceContext);

export const MarketplaceProvider = ({ children }) => {
    // -- User / Auth State --
    const [user, setUser] = useState(null); // null = Guest, object = Logged in

    const login = (provider) => {
        // Simulate API Login
        const mockUser = {
            id: 'u1',
            name: '王小明',
            email: 'wang@example.com',
            avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=200',
            bio: '熱愛攝影與復古玩物的收藏家，歡迎交流！',
            provider: provider
        };
        setUser(mockUser);
    };

    const logout = () => {
        setUser(null);
    };

    const updateUser = (updates) => {
        setUser(prev => ({ ...prev, ...updates }));
    };

    // -- Product Data --
    // Added 'ownerId' field to simulate products belonging to current user
    const [products, setProducts] = useState([
        {
            id: 1,
            title: '復古底片相機 Canon AE-1',
            price: 4500,
            image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=800',
            category: '3C',
            condition: '二手',
            transaction: '寄送',
            date: '2024-12-20',
            description: '經典 35mm 底片相機，快門功能正常，外觀八成新。',
            ownerId: 'u1' // Mock: Owned by the logged-in user
        },
        {
            id: 2,
            title: '真皮手工郵差包',
            price: 2500,
            image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&q=80&w=800',
            category: '男女時尚',
            condition: '全新',
            transaction: '寄送',
            date: '2024-12-22',
            description: '全手工製作真皮包款，適合日常通勤使用。',
            ownerId: 'u2'
        },
        {
            id: 3,
            title: '機械鍵盤 Keychron K2',
            price: 3500,
            image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=800',
            category: '3C',
            condition: '二手',
            transaction: '面交',
            date: '2024-12-21',
            description: '清脆的青軸手感，RGB 背光，附原廠盒裝。',
            ownerId: 'u3'
        },
        {
            id: 4,
            title: '北歐風極簡檯燈',
            price: 900,
            image: 'https://images.unsplash.com/photo-1507473888900-52e1adad54ac?auto=format&fit=crop&q=80&w=800',
            category: '居家生活',
            condition: '全新',
            transaction: '寄送',
            date: '2024-12-25',
            description: 'LED 護眼檯燈，可調整亮度與色溫，提升居家氛圍。',
            ownerId: 'u1' // Mock: Owned by the logged-in user
        },
        {
            id: 5,
            title: 'Jo Malone 英國梨與小蒼蘭',
            price: 1800,
            image: 'https://images.unsplash.com/photo-1594035910387-406691aa9303?auto=format&fit=crop&q=80&w=800',
            category: '美容保健',
            condition: '二手',
            transaction: '寄送',
            date: '2024-12-18',
            description: '僅噴過兩次，水位如圖，附原廠盒。',
            ownerId: 'u4'
        },
        {
            id: 6,
            title: '黑膠唱片機',
            price: 3200,
            image: 'https://images.unsplash.com/photo-1542208998-f6dbbb27a72f?auto=format&fit=crop&q=80&w=800',
            category: '休閒嗜好',
            condition: '二手',
            transaction: '面交',
            date: '2024-12-15',
            description: '支援藍芽播放，內建喇叭，適合新手入門。',
            ownerId: 'u5'
        },
        {
            id: 7,
            title: 'Nike Air Force 1',
            price: 2800,
            image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800',
            category: '男女時尚',
            condition: '全新',
            transaction: '寄送',
            date: '2024-12-24',
            description: '經典全白配色，尺寸 US 10，未落地。',
            ownerId: 'u6'
        }
    ]);

    const [cart, setCart] = useState([]);

    const addProduct = (product) => {
        const newProduct = {
            ...product,
            id: Date.now(),
            condition: product.condition || '二手',
            transaction: product.transaction || '寄送',
            date: new Date().toISOString().split('T')[0],
            ownerId: user ? user.id : 'guest' // Assign current user as owner
        };
        setProducts([newProduct, ...products]);
    };

    const addToCart = (product) => {
        setCart([...cart, product]);
    };

    const removeFromCart = (productId) => {
        setCart(cart.filter(item => item.id !== productId));
    };

    const clearCart = () => {
        setCart([]);
    };

    const cartTotal = cart.reduce((total, item) => total + Number(item.price), 0);

    // Get products owned by current user
    const userProducts = user ? products.filter(p => p.ownerId === user.id) : [];

    return (
        <MarketplaceContext.Provider value={{
            user,
            login,
            logout,
            updateUser,
            products,
            userProducts, // Expose user's products
            cart,
            addProduct,
            addToCart,
            removeFromCart,
            clearCart,
            cartTotal
        }}>
            {children}
        </MarketplaceContext.Provider>
    );
};
