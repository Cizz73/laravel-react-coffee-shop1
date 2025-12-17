
import { useStateContext } from '../contexts/ContextProviders';
import { Navigate, useNavigate } from 'react-router-dom';

export default function User() {
    const { user, token, setUser, setToken } = useStateContext();
    const navigate = useNavigate();
if (!token) {
    return <Navigate to='/auth/login' replace />
}
    const handleLogout = () => {
        setUser({});
        setToken(null);
        navigate('/');
    };
    if (!token) {
        return null;
    }
    return (
        <div style={{
            minHeight: '90vh',
            background: 'linear-gradient(rgba(59,30,26,0.92), rgba(93,46,30,0.88)), url("https://images.unsplash.com/photo-1444418185997-114540110986?w=1600") center/cover',
            color: '#E8D5B7',
            padding: '40px 20px'
        }}>
            <div style={{
                maxWidth: '1000px',
                margin: '0 auto',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '40px',
                '@media (max-width: 768px)': { gridTemplateColumns: '1fr' }
            }}>
                <div style={{
                    background: 'rgba(59, 30, 26, 0.95)',
                    padding: '40px',
                    borderRadius: '20px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                    textAlign: 'center'
                }}>
                    <div style={{
                        width: '120px',
                        height: '120px',
                        background: '#D4A574',
                        borderRadius: '50%',
                        margin: '0 auto 20px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '50px',
                        fontWeight: 'bold'
                    }}>
                        {user.name?.[0]?.toUpperCase() || 'U'}
                    </div>

                    <h1 style={{ fontSize: '32px', marginBottom: '10px' }}>
                        Привет, {user.name || 'Кофеман'}!
                    </h1>
                    <p style={{ fontSize: '18px', opacity: 0.9, marginBottom: '30px' }}>
                        Добро пожаловать в личный кабинет
                    </p>

                    <div style={{ textAlign: 'left', fontSize: '17px', lineHeight: '2' }}>
                        <p><strong>Email:</strong> {user.email || 'example@coffee.shop'}</p>
                        <p><strong>Телефон:</strong> +7 (999) 123-45-67</p>
                        <p><strong>Дата регистрации:</strong> 08 декабря 2025</p>
                        <p><strong>Любимый напиток:</strong> Эспрессо доппио</p>
                    </div>

                    <button onClick={handleLogout} style={{
                        marginTop: '30px',
                        background: 'transparent',
                        border: '2px solid #E8D5B7',
                        color: '#E8D5B7',
                        padding: '14px 40px',
                        borderRadius: '30px',
                        fontSize: '18px',
                        cursor: 'pointer',
                        transition: 'all 0.3s'
                    }}>
                        Выйти из аккаунта
                    </button>
                </div>

                <div style={{
                    background: 'rgba(59, 30, 26, 0.95)',
                    padding: '40px',
                    borderRadius: '20px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
                }}>
                    <h2 style={{ fontSize: '28px', marginBottom: '25px', textAlign: 'center' }}>
                        Ваши последние заказы
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {[
                            { id: 142, date: '07 декабря 2025', items: 'Латте + Круассан', total: 420, status: 'Доставлен' },
                            { id: 139, date: '05 декабря 2025', items: 'Капучино ×2', total: 360, status: 'Доставлен' },
                            { id: 137, date: '03 декабря 2025', items: 'Американо + Маффин', total: 290, status: 'В обработке' },
                        ].map(order => (
                            <div key={order.id} style={{
                                background: 'rgba(212, 165, 116, 0.15)',
                                padding: '20px',
                                borderRadius: '15px',
                                borderLeft: '5px solid #D4A574'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                    <strong>Заказ №{order.id}</strong>
                                    <span style={{ color: '#D4A574' }}>{order.status}</span>
                                </div>
                                <p style={{ margin: '8px 0', opacity: 0.9 }}>{order.date}</p>
                                <p style={{ margin: '8px 0' }}>{order.items}</p>
                                <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#D4A574' }}>
                                    {order.total} ₽
                                </p>
                            </div>
                        ))}
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '30px' }}>
                        <button onClick={() => navigate('/menu')} style={{
                            background: '#D4A574',
                            color: '#3B1E1A',
                            padding: '14px 40px',
                            border: 'none',
                            borderRadius: '30px',
                            fontSize: '18px',
                            fontWeight: 'bold',
                            cursor: 'pointer'
                        }}>
                            Перейти к меню
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}