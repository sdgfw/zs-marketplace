import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Bitcoin, CheckCircle, MapPin, Phone, User, AlertCircle } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import Button from '../components/common/Button';

const Checkout = () => {
    const { cartTotal, clearCart } = useMarketplace();
    const navigate = useNavigate();
    const [paymentMethod, setPaymentMethod] = useState('bank');
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Shipping Info State
    const [shippingInfo, setShippingInfo] = useState({
        name: '',
        phone: '',
        storeName: ''
    });

    const [phoneError, setPhoneError] = useState('');

    const TRANSACTION_FEE = 15;
    const finalTotal = cartTotal + TRANSACTION_FEE;

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setShippingInfo({ ...shippingInfo, [name]: value });

        // Clear error when user starts typing again
        if (name === 'phone') {
            setPhoneError('');
        }
    };

    const handlePayment = (e) => {
        e.preventDefault(); // Prevent form submission refresh

        // Validation
        if (shippingInfo.phone.length !== 10) {
            setPhoneError('手機號碼必須剛好是 10 碼');
            return;
        }

        setIsProcessing(true);
        // Simulate API call
        setTimeout(() => {
            setIsProcessing(false);
            setIsSuccess(true);
            clearCart();
        }, 2000);
    };

    if (isSuccess) {
        return (
            <div style={{ textAlign: 'center', padding: '4rem 0' }}>
                <div style={{ color: '#00cec9', marginBottom: '1rem' }}>
                    <CheckCircle size={80} />
                </div>
                <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>付款成功！</h2>
                <p style={{ color: '#666', marginBottom: '0.5rem' }}>感謝您的購買。</p>
                <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '2rem' }}>
                    商品將寄送至：7-11 {shippingInfo.storeName} 門市<br />
                    收件人：{shippingInfo.name} ({shippingInfo.phone})
                </p>
                <Button onClick={() => navigate('/')}>返回首頁</Button>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center' }}>結帳</h2>

            <form onSubmit={handlePayment} style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 3fr) minmax(0, 2fr)', gap: '3rem', alignItems: 'start' }}>

                {/* Left Column: Shipping & Payment Method */}
                <div>
                    {/* Shipping Information */}
                    <section style={{ marginBottom: '3rem' }}>
                        <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <MapPin size={24} color="var(--color-primary)" /> 收件資訊 (統一超商)
                        </h3>
                        <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>真實姓名</label>
                                <div style={{ position: 'relative' }}>
                                    <User size={18} style={{ position: 'absolute', left: '12px', top: '14px', color: '#888' }} />
                                    <input
                                        type="text"
                                        name="name"
                                        value={shippingInfo.name}
                                        onChange={handleInputChange}
                                        placeholder="請輸入取件人姓名"
                                        required
                                        style={{ width: '100%', padding: '12px 12px 12px 40px', borderRadius: '8px', border: '1px solid #ddd', outline: 'none' }}
                                    />
                                </div>
                            </div>

                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>手機號碼</label>
                                <div style={{ position: 'relative' }}>
                                    <Phone size={18} style={{ position: 'absolute', left: '12px', top: '14px', color: '#888' }} />
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={shippingInfo.phone}
                                        onChange={handleInputChange}
                                        placeholder="請輸入常用手機號碼"
                                        required
                                        pattern="[0-9]*"
                                        style={{
                                            width: '100%',
                                            padding: '12px 12px 12px 40px',
                                            borderRadius: '8px',
                                            border: phoneError ? '2px solid #ff4757' : '1px solid #ddd',
                                            outline: 'none',
                                            transition: 'all 0.2s'
                                        }}
                                    />
                                </div>
                                {phoneError && (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ff4757', fontSize: '0.9rem', marginTop: '6px' }}>
                                        <AlertCircle size={14} />
                                        {phoneError}
                                    </div>
                                )}
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>7-11 店名</label>
                                <div style={{ position: 'relative' }}>
                                    <MapPin size={18} style={{ position: 'absolute', left: '12px', top: '14px', color: '#888' }} />
                                    <input
                                        type="text"
                                        name="storeName"
                                        value={shippingInfo.storeName}
                                        onChange={handleInputChange}
                                        placeholder="例如：台大公館門市"
                                        required
                                        style={{ width: '100%', padding: '12px 12px 12px 40px', borderRadius: '8px', border: '1px solid #ddd', outline: 'none' }}
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Payment Method */}
                    <section>
                        <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <CreditCard size={24} color="var(--color-primary)" /> 付款方式
                        </h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                            <div
                                onClick={() => setPaymentMethod('bank')}
                                style={{
                                    padding: '1.5rem',
                                    border: `2px solid ${paymentMethod === 'bank' ? 'var(--color-primary)' : 'transparent'}`,
                                    background: 'white',
                                    borderRadius: '12px',
                                    cursor: 'pointer',
                                    display: 'flex', alignItems: 'center', gap: '1rem',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <CreditCard size={24} color={paymentMethod === 'bank' ? 'var(--color-primary)' : '#888'} />
                                <div>
                                    <div style={{ fontWeight: 'bold' }}>銀行轉帳</div>
                                    <div style={{ fontSize: '0.8rem', color: '#666' }}>一般銀行匯款</div>
                                </div>
                            </div>

                            <div
                                onClick={() => setPaymentMethod('crypto')}
                                style={{
                                    padding: '1.5rem',
                                    border: `2px solid ${paymentMethod === 'crypto' ? 'var(--color-primary)' : 'transparent'}`,
                                    background: 'white',
                                    borderRadius: '12px',
                                    cursor: 'pointer',
                                    display: 'flex', alignItems: 'center', gap: '1rem',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <Bitcoin size={24} color={paymentMethod === 'crypto' ? 'var(--color-primary)' : '#888'} />
                                <div>
                                    <div style={{ fontWeight: 'bold' }}>加密貨幣支付</div>
                                    <div style={{ fontSize: '0.8rem', color: '#666' }}>ETH, BTC, USDC</div>
                                </div>
                            </div>
                        </div>

                        {paymentMethod === 'bank' && (
                            <div style={{ background: '#f8f9fa', padding: '1rem', borderRadius: '8px', marginBottom: '2rem', fontSize: '0.9rem' }}>
                                <p><strong>銀行代碼：</strong> Galactic Bank (808)</p>
                                <p><strong>帳號：</strong> 1234-5678-9012</p>
                                <p><strong>戶名：</strong> Zs二手販賣部</p>
                            </div>
                        )}

                        {paymentMethod === 'crypto' && (
                            <div style={{ background: '#f8f9fa', padding: '1rem', borderRadius: '8px', marginBottom: '2rem', fontSize: '0.9rem' }}>
                                <p><strong>錢包地址：</strong></p>
                                <code style={{ background: '#eee', padding: '4px', display: 'block', marginTop: '4px', wordBreak: 'break-all' }}>0x71C7656EC7ab88b098defB751B7401B5f6d8976F</code>
                            </div>
                        )}
                    </section>
                </div>

                {/* Right Column: Order Summary */}
                <div>
                    <section style={{ position: 'sticky', top: '100px' }}>
                        <h3 style={{ marginBottom: '1.5rem' }}>訂單摘要</h3>
                        <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid #eee' }}>
                                <span>小計</span>
                                <span>${cartTotal}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '1rem', borderBottom: '1px solid #eee' }}>
                                <span>平台手續費</span>
                                <span>${TRANSACTION_FEE}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                                <span>總計</span>
                                <span>${finalTotal}</span>
                            </div>

                            <div style={{ marginTop: '2rem' }}>
                                <Button
                                    type="submit"
                                    variant="primary"
                                    style={{ width: '100%', padding: '14px', fontSize: '1.1rem' }}
                                >
                                    {isProcessing ? '處理中...' : `確認支付 $${finalTotal}`}
                                </Button>
                                <p style={{ fontSize: '0.8rem', color: '#888', textAlign: 'center', marginTop: '1rem' }}>
                                    點擊支付即代表您同意我們的服務條款
                                </p>
                            </div>
                        </div>
                    </section>
                </div>

            </form>
        </div>
    );
};

export default Checkout;
