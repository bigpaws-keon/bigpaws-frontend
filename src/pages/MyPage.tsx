import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPlaces } from '../api/place';
import { getMyBookmarks } from '../api/bookmark';
import { getMyVisitPlans, deleteVisitPlan } from '../api/visitPlan';
import { useAppSelector } from '../store/hooks';
import type { Place } from '../types/place';
import type { VisitPlan } from '../types/visitPlan';
import PlaceCard from '../components/PlaceCard/PlaceCard';
import styles from './MyPage.module.css';

function MyPage() {
    const { user } = useAppSelector((state) => state.auth);
    const [bookmarkedPlaces, setBookmarkedPlaces] = useState<Place[]>([]);
    const [visitPlans, setVisitPlans] = useState<VisitPlan[]>([]);
    const [tab, setTab] = useState<'bookmarks' | 'visits'>('bookmarks');

    useEffect(() => {
        loadBookmarks();
        getMyVisitPlans().then(setVisitPlans).catch(() => {});
    }, []);

    const loadBookmarks = async () => {
        try {
            const ids = await getMyBookmarks();
            if (ids.length === 0) {
                setBookmarkedPlaces([]);
                return;
            }
            const allPlaces = await getPlaces();
            setBookmarkedPlaces(allPlaces.filter((p) => ids.includes(p.id)));
        } catch {
            setBookmarkedPlaces([]);
        }
    };

    const handleVisitDelete = async (planId: number) => {
        if (!confirm('방문 예고를 취소하시겠습니까?')) return;
        await deleteVisitPlan(planId);
        getMyVisitPlans().then(setVisitPlans);
    };

    const formatDate = (dateStr: string) => {
        const d = new Date(dateStr);
        return `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
    };

    if (!user) {
        return (
            <div className={styles.container}>
                <p><Link to="/login">로그인</Link>이 필요합니다.</p>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <div className={styles.profile}>
                <div className={styles.avatar}>{user.nickname.charAt(0)}</div>
                <div>
                    <h2>{user.nickname}</h2>
                    <p className={styles.email}>{user.email}</p>
                </div>
            </div>

            <div className={styles.tabs}>
                <button
                    className={`${styles.tab} ${tab === 'bookmarks' ? styles.active : ''}`}
                    onClick={() => setTab('bookmarks')}
                >
                    ❤️ 찜한 장소 ({bookmarkedPlaces.length})
                </button>
                <button
                    className={`${styles.tab} ${tab === 'visits' ? styles.active : ''}`}
                    onClick={() => setTab('visits')}
                >
                    📅 방문 예고 ({visitPlans.length})
                </button>
            </div>

            {tab === 'bookmarks' && (
                <div>
                    {bookmarkedPlaces.length > 0 ? (
                        <div className={styles.grid}>
                            {bookmarkedPlaces.map((place) => (
                                <PlaceCard key={place.id} place={place} />
                            ))}
                        </div>
                    ) : (
                        <p className={styles.empty}>찜한 장소가 없습니다.</p>
                    )}
                </div>
            )}

            {tab === 'visits' && (
                <div>
                    {visitPlans.length > 0 ? (
                        <ul className={styles.visitList}>
                            {visitPlans.map((plan) => (
                                <li key={plan.id} className={styles.visitItem}>
                                    <div className={styles.visitInfo}>
                                        <Link to={`/places/${plan.placeId}`} className={styles.visitPlace}>
                                            {plan.placeName}
                                        </Link>
                                        <span className={styles.visitDate}>{formatDate(plan.visitDate)}</span>
                                        <span className={styles.visitDog}>
                                            {plan.dogName} ({plan.dogBreed || '견종 미입력'})
                                        </span>
                                        {plan.memo && <span className={styles.visitMemo}>{plan.memo}</span>}
                                    </div>
                                    <button className={styles.deleteBtn} onClick={() => handleVisitDelete(plan.id)}>취소</button>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className={styles.empty}>예정된 방문이 없습니다.</p>
                    )}
                </div>
            )}
        </div>
    );
}

export default MyPage;
