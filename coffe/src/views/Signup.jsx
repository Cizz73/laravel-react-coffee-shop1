import { Link, useNavigate } from 'react-router-dom';
import { useRef, useState } from "react";
import axiosClient from '../axios-client';
import { useStateContext } from '../contexts/ContextProviders';

export default function Signup() {
    const nameRef = useRef();
    const emailRef = useRef();
    const passwordRef = useRef();
    const passwordConfirmRef = useRef();
    const { setUser, setToken } = useStateContext();
    const navigate = useNavigate();

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const onSubmit = (ev) => {
        ev.preventDefault();
        setErrors({});
        setLoading(true);

        const payload = {
            name: nameRef.current.value,
            email: emailRef.current.value,
            password: passwordRef.current.value,
            password_confirmation: passwordConfirmRef.current.value
        };

        axiosClient.post('/signup', payload)
            .then(({data}) => {
                setUser(data.user)
                setToken(data.token)
                navigate('/user/info')
            })
            
            .catch(err => {
                const response = err.response;
                if(response && response.status === 422) {
                    setErrors(response.data.errors || {});
                } else if (response) {
                    // show server message for non-validation errors
                    const message = response.data?.message || 'Ошибка сервера. Попробуйте позже.';
                    setErrors({ general: [message] });
                } else {
                    setErrors({ general: ['Сервер недоступен.'] });
                }
                console.error('Signup error', err);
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
            background: 'linear-gradient(rgba(59,30,26,0.88), rgba(93,46,30,0.92)), url("https://images.unsplash.com/photo-1444418185997-114540110986?w=1400") center/cover',
            color: '#E8D5B7'
        }}>
            <div style={{
                background: 'rgba(59, 30, 26, 0.94)',
                padding: '50px 60px',
                borderRadius: '20px',
                boxShadow: '0 15px 35px rgba(0,0,0,0.5)',
                width: '420px',
                textAlign: 'center'
            }}>
                <h1 style={{ fontSize: '36px', marginBottom: '10px' }}>Присоединяйся!</h1>
                <p style={{ marginBottom: '40px' }}>Стань частью нашего кофейного сообщества</p>

                <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                    <div>
                        <input
                            ref={nameRef}
                            type="text"
                            placeholder="Имя"
                            style={{ padding: '16px', borderRadius: '12px', border: errors.name ? '2px solid #ff6b6b' : 'none', background: '#5D2E1E', color: '#E8D5B7', fontSize: '16px', width: '100%', boxSizing: 'border-box' }}
                        />
                        {errors.name && <p style={{ color: '#ff6b6b', fontSize: '14px', marginTop: '5px' }}>{errors.name[0]}</p>}
                    </div>
                    <div>
                        <input
                            ref={emailRef}
                            type="email"
                            placeholder="Email"
                            style={{ padding: '16px', borderRadius: '12px', border: errors.email ? '2px solid #ff6b6b' : 'none', background: '#5D2E1E', color: '#E8D5B7', fontSize: '16px', width: '100%', boxSizing: 'border-box' }}
                        />
                        {errors.email && <p style={{ color: '#ff6b6b', fontSize: '14px', marginTop: '5px' }}>{errors.email[0]}</p>}
                    </div>
                    <div>
                        <input
                            ref={passwordRef}
                            type="password"
                            placeholder="Пароль"
                            style={{ padding: '16px', borderRadius: '12px', border: errors.password ? '2px solid #ff6b6b' : 'none', background: '#5D2E1E', color: '#E8D5B7', fontSize: '16px', width: '100%', boxSizing: 'border-box' }}
                        />
                        {errors.password && <p style={{ color: '#ff6b6b', fontSize: '14px', marginTop: '5px' }}>{errors.password[0]}</p>}
                    </div>
                    <div>
                        <input
                            ref={passwordConfirmRef}
                            type="password"
                            placeholder="Подтверждение пароля"
                            style={{ padding: '16px', borderRadius: '12px', border: errors.password_confirmation ? '2px solid #ff6b6b' : 'none', background: '#5D2E1E', color: '#E8D5B7', fontSize: '16px', width: '100%', boxSizing: 'border-box' }}
                        />
                        {errors.password_confirmation && <p style={{ color: '#ff6b6b', fontSize: '14px', marginTop: '5px' }}>{errors.password_confirmation[0]}</p>}
                    </div>
                    {errors.general && <p style={{ color: '#ff6b6b', fontSize: '14px', marginTop: '8px' }}>{errors.general[0]}</p>}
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
                        {loading ? 'Загрузка...' : 'Создать аккаунт'}
                    </button>
                </form>

                <p style={{ marginTop: '25px' }}>
                    Уже с нами? <Link to="/auth/login" style={{ color: '#D4A574', fontWeight: 'bold' }}>Войти</Link>
                </p>
            </div>
        </div>
    );
}
