import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../api/auth';
import { useAppDispatch } from '../store/hooks';
import { setCredentials } from '../store/authSlice';
import styles from './AuthForm.module.css';

function Register() {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [nickname, setNickname] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        try {
            const response = await register({ email, password, nickname });
            dispatch(setCredentials({
                token: response.token,
                user: { email: response.email, nickname: response.nickname },
            }));
            navigate('/');
        } catch {
            setError('이미 사용 중인 이메일입니다.');
        }
    };

    return (
        <div className={styles.container}>
            <h2>회원가입</h2>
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
                <div className={styles.field}>
                    <label>닉네임</label>
                    <input value={nickname} onChange={(e) => setNickname(e.target.value)} />
                </div>
                <button type="submit" className={styles.submitBtn}>회원가입</button>
            </form>
            <p className={styles.link}>이미 계정이 있으신가요? <Link to="/login">로그인</Link></p>
        </div>
    );
}

export default Register;
