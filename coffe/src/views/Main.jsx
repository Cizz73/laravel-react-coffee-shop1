// src/views/Main.jsx
import { Link } from 'react-router-dom';

export default function Main() {
    return (
        <div style={{
            minHeight: '90vh',
            background: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url("https://images.unsplash.com/photo-1498804103-5387e4c6f9a7?w=1600") center/cover',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#E8D5B7',
            textAlign: 'center',
            padding: '0 20px'
        }}>
            <h1 style={{ fontSize: '64px', marginBottom: '20px' }}>Coffee Shop</h1>
            <p style={{ fontSize: '28px', marginBottom: '40px' }}>Лучший кофе — это тот, что ждёт тебя здесь</p>
            <Link to="/menu" style={{
                background: '#D4A574',
                color: '#3B1E1A',
                padding: '18px 50px',
                fontSize: '22px',
                border: 'none',
                borderRadius: '50px',
                cursor: 'pointer',
                fontWeight: 'bold',
                textDecoration: 'none',
                display: 'inline-block'
            }}>
                Перейти к меню
            </Link>
        </div>
    );
}