import { useEffect, useState } from 'react';
import axiosClient from '../axios-client';

export default function CoffeeMenu() {
    const [coffee, setCoffee] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        getCoffee();
    }, []);

    const getCoffee = () => {
        setLoading(true);
        axiosClient.get('/coffee')
            .then(({ data }) => {
                setCoffee(data.data || []);
                setLoading(false);
            })
            .catch(() => {
                setCoffee([
                    { name: 'Эспрессо', price: 120, description: 'Крепкий и ароматный', size: { name: 'Маленький', ml: 60 }, available: true },
                    { name: 'Капучино', price: 220, description: 'Мягкая пенка и шоколад', size: { name: 'Средний', ml: 200 }, available: true },
                    { name: 'Латте', price: 260, description: 'Молочный и мягкий', size: { name: 'Большой', ml: 350 }, available: false }
                ]);
                setLoading(false);
            });
    };

    return (
        <div style={{ maxWidth: 1000, margin: '40px auto', padding: '0 20px' }}>
            <h1 style={{ marginBottom: 20 }}>Меню кофе</h1>
            {loading && <p>Загрузка...</p>}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20 }}>
                {coffee.map(c => (
                    <div key={c.id || (c.name + c.price)} style={{ background: 'rgba(59,30,26,0.95)', padding: 20, borderRadius: 12, color: '#E8D5B7', opacity: c.available ? 1 : 0.6 }}>
                        {/* image */}
                        <div style={{ marginBottom: 12 }}>
                            <img
                                src={c.image || 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&auto=format&fit=crop&q=80'}
                                alt={c.name}
                                style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 8, display: 'block' }}
                                onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&auto=format&fit=crop&q=80' }}
                            />
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h3 style={{ margin: 0 }}>{c.name}</h3>
                            <span style={{ fontWeight: 'bold' }}>{c.price} ₽</span>
                        </div>
                        <p style={{ opacity: 0.9 }}>{c.description}</p>
                        <p style={{ fontSize: 14, opacity: 0.8 }}>Размер: {c.size?.name} — {c.size?.ml} мл</p>

                        <div style={{ marginTop: 12, display: 'flex', gap: 8, alignItems: 'center' }}>
                            {!c.available && <div style={{ color: '#fff', background: '#D9534F', display: 'inline-block', padding: '6px 10px', borderRadius: 8 }}>Не доступен</div>}
                            <button disabled={!c.available} style={{ marginLeft: 'auto', padding: '8px 12px', borderRadius: 8, border: 'none', background: c.available ? '#6C4B36' : '#9e9e9e', color: '#fff', cursor: c.available ? 'pointer' : 'not-allowed' }}>Заказать</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
