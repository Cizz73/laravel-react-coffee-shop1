import { Link, useNavigate } from 'react-router-dom';
import { useStateContext } from '../contexts/ContextProviders';

export default function Navbar() {
    const { user, token, setUser, setToken } = useStateContext();
    const navigate = useNavigate();

    const handleLogout = () => {
        setUser({});
        setToken(null);
        navigate('/');
    };

    return (
        <nav style={{
            background: 'linear-gradient(135deg, #3B1E1A 0%, #5D2E1E 100%)',
            padding: '20px 0',
            boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            fontFamily: '"Segoe UI", Arial, sans-serif'
        }}>
            <div style={{
                maxWidth: '1300px',
                margin: '0 auto',
                padding: '0 30px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <Link to="/" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    textDecoration: 'none',
                    color: '#E8D5B7'
                }}>
                    <div style={{ fontSize: '38px' }}>Coffee Shop</div>
                </Link>

                <div style={{ display: 'flex', alignItems: 'center', gap: '35px', fontSize: '17px' }}>
                    <Link to="/" style={{ color: '#E8D5B7', textDecoration: 'none', fontWeight: '500' }}>
                        Главная
                    </Link>
                    <Link to="/menu" style={{ color: '#E8D5B7', textDecoration: 'none', fontWeight: '500' }}>
                        Меню
                    </Link>

                    {!token ? (
                        <>
                            <Link to="/auth/login" style={{ color: '#E8D5B7', textDecoration: 'none' }}>
                                Войти
                            </Link>
                            <Link to="/auth/signup" style={{
                                background: '#D4A574',
                                color: '#3B1E1A',
                                padding: '10px 24px',
                                borderRadius: '30px',
                                textDecoration: 'none',
                                fontWeight: 'bold'
                            }}>
                                Регистрация
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link to="/user/info" style={{ color: '#E8D5B7', textDecoration: 'none' }}>
                                Профиль
                            </Link>
                            <span style={{ color: '#E8D5B7' }}>Привет, {user.name || 'кофеман'}!</span>
                            <button onClick={handleLogout} style={{
                                background: 'transparent',
                                border: '2px solid #E8D5B7',
                                color: '#E8D5B7',
                                padding: '10px 22px',
                                borderRadius: '30px',
                                cursor: 'pointer',
                                fontSize: '16px',
                                transition: 'all 0.3s'
                            }}>
                                Выйти
                            </button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}