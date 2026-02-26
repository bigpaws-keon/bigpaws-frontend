import { useEffect, useState } from 'react';
import type { Place } from '../../types/place';
import styles from './Places.module.css'
import { getPlaces } from '../../api/place';
import { Link } from 'react-router-dom';
import PlaceCard from '../PlaceCard/PlaceCard';

function Places() {
  const [places, setPlaces] = useState<Place[]>([]);

  useEffect(() => {
    getPlaces().then(setPlaces);
  }, []);

  // const samplePlaces: Place[] = [
  //   {
  //     id: 1,
  //     name: '섬마을 사나이',
  //     description: '사장님 매우 친절. 매장은 작지만 자리만 있다면 강추. 테이블 4, 5개. 대형견은 무리. 젊은 사람들이 많고 해산물을 좋아하고 힙한 분위기를 좋아하는 견주들에게 추천. 테라스 테이블 하나 있어 여름에도 굳',
  //   },
  //   {
  //     id: 2,
  //     name: '나이브',
  //     description: '캐쥬얼 레스토랑 또는 펍. 매우 힙한 분위기. 매장이 넓고 좌석끼리 공간이 잘 떨어져 있다. 지인들끼리 가서 연말에 파티하기 굉장히 좋은 분위기. 이탈리안, 멕시칸 등 다양한 스타일의 음식들. 맥주, 소주, 와인 등 주류 많음',
  //   },
  // ];

  return (
    <div className={styles.places}>
      <Link to="/places/new" className={styles.button}>등록하기</Link>
      <div className={styles.grid}>
        {places.map((place) => (
          <PlaceCard key={place.id} place={place} />
        ))}
      </div>
    </div>
  );
}

export default Places


