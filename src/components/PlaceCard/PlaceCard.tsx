import { Link } from 'react-router-dom';
import type { Place } from '../../types/place';
import { CATEGORY_LABEL } from '../../constants/place';
import styles from './PlaceCard.module.css';

const CATEGORY_IMAGES: Record<string, string> = {
    CAFE: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=250&fit=crop',
    RESTAURANT: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=250&fit=crop',
    BAR: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&h=250&fit=crop',
    ACCOMMODATION: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=250&fit=crop',
    PARK: 'https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?w=400&h=250&fit=crop',
};

function ScoreBar({ label, score, emoji }: { label: string; score: number; emoji: string }) {
    const percentage = (score / 5) * 100;
    const getColor = (score: number) => {
        if (score >= 4) return '#4CAF50';
        if (score >= 3) return '#FF9800';
        return '#f44336';
    };

    return (
        <div className={styles.scoreRow}>
            <span className={styles.scoreLabel}>{emoji} {label}</span>
            <div className={styles.barBg}>
                <div
                    className={styles.barFill}
                    style={{ width: `${percentage}%`, backgroundColor: getColor(score) }}
                />
            </div>
            <span className={styles.scoreValue}>{score}</span>
        </div>
    );
}

function PlaceCard({ place }: { place: Place }) {
    const location = [place.region, place.district, place.neighborhood].filter(Boolean).join(' ');
    const image = CATEGORY_IMAGES[place.category] || CATEGORY_IMAGES.CAFE;

    return (
        <Link to={`/places/${place.id}`} className={styles.card}>
            <div className={styles.imageWrapper}>
                <img src={image} alt={place.name} className={styles.image} />
                <span className={styles.badge}>{CATEGORY_LABEL[place.category] || place.category}</span>
            </div>
            <div className={styles.content}>
                <div className={styles.cardHeader}>
                    <h3 className={styles.name}>{place.name}</h3>
                    <span className={styles.location}>{location}</span>
                </div>
                {place.reviewCount > 0 ? (
                    <div className={styles.scores}>
                        <ScoreBar label="친절도" score={place.avgKindnessScore} emoji="🐾" />
                        <ScoreBar label="공간" score={place.avgSizeScore} emoji="📏" />
                        <ScoreBar label="대형견" score={place.avgBigDogScore} emoji="🐕" />
                    </div>
                ) : (
                    <p className={styles.noReview}>아직 리뷰가 없습니다</p>
                )}
                <p className={styles.description}>{place.description}</p>
                <div className={styles.cardFooter}>
                    <span className={styles.reviewCount}>리뷰 {place.reviewCount}개</span>
                    {place.reviewCount > 0 && (
                        <span className={styles.overallScore}>종합 {place.overallScore}</span>
                    )}
                </div>
            </div>
        </Link>
    );
}

export default PlaceCard;
