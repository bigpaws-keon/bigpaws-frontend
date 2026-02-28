import { Link, useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { logout } from '../../store/authSlice';
import styles from './Header.module.css';

function Header() {
    const { user } = useAppSelector((state) => state.auth);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate('/');
    };

    return (
        <header className={styles.header}>
            <div>
                <Link to="/"><h1>빅퍼스</h1></Link>
                <p className={styles.subtitle}>중대형견과 함께 하는 생활</p>
            </div>
            <nav className={styles.nav}>
                {user ? (
                    <>
                        <Link to="/mypage" className={styles.nickname}>{user.nickname}님</Link>
                        <button onClick={handleLogout} className={styles.logoutBtn}>로그아웃</button>
                    </>
                ) : (
                    <Link to="/login" className={styles.loginBtn}>로그인</Link>
                )}
            </nav>
        </header>
    );
}

export default Header;
