import type { Place } from '../../types/place';
import styles from './PlaceCard.module.css';

function PlaceCard({ place }: { place: Place }) {
    return (
        <div className={styles.card}>
            <h3>{place.name}</h3>
            <p>{place.description}</p>
        </div>
    );
}

export default PlaceCard;