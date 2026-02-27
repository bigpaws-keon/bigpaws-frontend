import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../api/auth';
import { useAppDispatch } from '../store/hooks';
import { setCredentials } from '../store/authSlice';
import styles from './AuthForm.module.css';

function Login() {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        try {
            const response = await login({ email, password });
            dispatch(setCredentials({
                token: response.token,
                user: { email: response.email, nickname: response.nickname },
            }));
            navigate('/');
        } catch {
            setError('이메일 또는 비밀번호가 올바르지 않습니다.');
        }
    };

    return (
        <div className={styles.container}>
            <h2>로그인</h2>
            {error && <p className={styles.error}>{error}</p>}
            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.field}>
                    <label>이메일</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className={styles.field}>
                    <label>비밀번호</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <button type="submit" className={styles.submitBtn}>로그인</button>
            </form>
            <p className={styles.link}>계정이 없으신가요? <Link to="/register">회원가입</Link></p>
        </div>
    );
}

export default Login;
