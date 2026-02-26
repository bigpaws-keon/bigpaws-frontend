import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getPlace } from '../api/place';
import type { Place } from '../types/place';

function PlaceDetail() {
    const { id } = useParams();
    const [place, setPlace] = useState<Place | null>(null);

    useEffect(() => {
        if (id) {
            getPlace(Number(id)).then(setPlace);
        }
    }, [id]);

    if (!place) return <div>로딩중...</div>;

    return (
        <div>
            <h2>{place.name}</h2>
            <p>{place.description}</p>
            {/* 나중에 여기에 리뷰 목록 추가 */}
        </div>
    );
}

export default PlaceDetail;