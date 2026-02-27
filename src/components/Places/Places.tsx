import { useEffect, useState } from 'react';
import type { Place } from '../../types/place';
import styles from './Places.module.css'
import { getPlaces } from '../../api/place';
import { Link } from 'react-router-dom';
import PlaceCard from '../PlaceCard/PlaceCard';
import { useAppSelector } from '../../store/hooks';

function Places() {
  const [places, setPlaces] = useState<Place[]>([]);
  const { user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    getPlaces().then(setPlaces);
  }, []);

  return (
    <div className={styles.places}>
      {user && <Link to="/places/new" className={styles.button}>등록하기</Link>}
      <div className={styles.grid}>
        {places.map((place) => (
          <PlaceCard key={place.id} place={place} />
        ))}
      </div>
    </div>
  );
}

export default Places


