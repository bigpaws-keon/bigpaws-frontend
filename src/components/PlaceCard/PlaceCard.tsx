import { Link } from 'react-router-dom';
import type { Place } from '../../types/place';
import styles from './PlaceCard.module.css';

function PlaceCard({ place }: { place: Place }) {
    return (
        <Link to={`/places/${place.id}`} className={styles.card}>
            <h3>{place.name}</h3>
            <ul className={styles.ratings}>
                <li>친절도 4.5</li>
                <li>매장크기 3.0</li>
                <li>대형견 4.2</li>
            </ul>
            <p>{place.description}</p>
        </Link>
    );
}

export default PlaceCard;