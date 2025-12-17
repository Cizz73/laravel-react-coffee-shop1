import { Link, useNavigate } from 'react-router-dom';
import { useRef, useState } from "react";
import axiosClient from '../axios-client';
import { useStateContext } from '../contexts/ContextProviders';

export default function Login() {
    const emailRef = useRef();
    const passwordRef = useRef();
    const { setUser, setToken } = useStateContext();
    const navigate = useNavigate();

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const onSubmit = (ev) => {
        ev.preventDefault();
        setErrors({});
        setMessage('');
        setLoading(true);

        const payload = {
            email: emailRef.current.value,
            password: passwordRef.current.value
        };

        axiosClient.post('/login', payload)
            .then(({data}) => {
                setUser(data.user)
                setToken(data.token)
                navigate('/user/info')
            })
            
            .catch(err => {
                const response = err.response;
                console.error('Login error', err);
                if (response) {
                    if (response.status === 422) {
                        setErrors(response.data.errors || {});
                        setMessage(response.data.message || 'Проверьте правильность заполнения формы');
                    } else {
                        setMessage(response.data?.message || 'Неверный email или пароль');
                    }
                } else {
                    setMessage('Сервер недоступен.');
                }
            })
            .finally(() => {
                setLoading(false);
            })
    }
    return (
        <div style={{
            minHeight: '80vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(rgba(59,30,26,0.85), rgba(93,46,30,0.9)), url("https://images.unsplash.com/photo-1495474472287-4d71bc168240?w=1400") center/cover',
            color: '#E8D5B7'
        }}>
            <div style={{
                background: 'rgba(59, 30, 26, 0.92)',
                padding: '50px 60px',
                borderRadius: '20px',
                boxShadow: '0 15px 35px rgba(0,0,0,0.4)',
                width: '420px',
                textAlign: 'center'
            }}>
                <h1 style={{ fontSize: '36px', marginBottom: '10px' }}>Welcome Back</h1>
                <p style={{ marginBottom: '40px', opacity: 0.9 }}>Войди, чтобы продолжить заказывать свой любимый кофе</p>

                
                <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                        <input
                            ref={emailRef}
                            type="email"
                            placeholder="Email"
                            style={{
                                padding: '16px',
                                borderRadius: '12px',
                                border: errors.email ? '2px solid #ff6b6b' : 'none',
                                fontSize: '16px',
                                background: '#5D2E1E',
                                color: '#E8D5B7',
                                width: '100%',
                                boxSizing: 'border-box'
                            }}
                        />
                        {errors.email && <p style={{ color: '#ff6b6b', fontSize: '14px', marginTop: '5px' }}>{errors.email[0]}</p>}
                    </div>
                    <div>
                        <input
                            ref={passwordRef}
                            type="password"
                            placeholder="Пароль"
                            style={{
                                padding: '16px',
                                borderRadius: '12px',
                                border: errors.password ? '2px solid #ff6b6b' : 'none',
                                fontSize: '16px',
                                background: '#5D2E1E',
                                color: '#E8D5B7',
                                width: '100%',
                                boxSizing: 'border-box'
                            }}
                        />
                        {errors.password && <p style={{ color: '#ff6b6b', fontSize: '14px', marginTop: '5px' }}>{errors.password[0]}</p>}
                        {message && <p style={{ color: '#ff6b6b', fontSize: '14px', marginTop: '8px' }}>{message}</p>}
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            background: '#D4A574',
                            color: '#3B1E1A',
                            padding: '16px',
                            border: 'none',
                            borderRadius: '12px',
                            fontSize: '18px',
                            fontWeight: 'bold',
                            cursor: loading ? 'not-allowed' : 'pointer',
                            marginTop: '10px',
                            opacity: loading ? 0.6 : 1
                        }}
                    >
                        {loading ? 'Загрузка...' : 'Войти'}
                    </button>
                </form>

                <p style={{ marginTop: '25px' }}>
                    Ещё нет аккаунта? <Link to="/auth/signup" style={{ color: '#D4A574', fontWeight: 'bold' }}>Зарегистрируйся</Link>
                </p>
            </div>
        </div>
    );
}