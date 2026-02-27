import { Link } from 'react-router-dom';
import type { Place } from '../../types/place';
import { CATEGORY_LABEL } from '../../constants/place';
import styles from './PlaceCard.module.css';

function PlaceCard({ place }: { place: Place }) {
    const location = [place.region, place.district, place.neighborhood].filter(Boolean).join(' ');

    return (
        <Link to={`/places/${place.id}`} className={styles.card}>
            <div className={styles.cardHeader}>
                <span className={styles.badge}>{CATEGORY_LABEL[place.category] || place.category}</span>
                <span className={styles.location}>{location}</span>
            </div>
            <h3 className={styles.name}>{place.name}</h3>
            {place.reviewCount > 0 ? (
                <ul className={styles.ratings}>
                    <li>친절도 {place.avgKindnessScore}</li>
                    <li>매장크기 {place.avgSizeScore}</li>
                    <li>대형견 {place.avgBigDogScore}</li>
                </ul>
            ) : (
                <p className={styles.noReview}>아직 리뷰가 없습니다</p>
            )}
            <p className={styles.description}>{place.description}</p>
        </Link>
    );
}

export default PlaceCard;