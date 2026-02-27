import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getPlace } from '../api/place';
import { getReviews, createReview } from '../api/review';
import type { Place } from '../types/place';
import type { Review } from '../types/review';

function PlaceDetail() {
    const { id } = useParams();
    const [place, setPlace] = useState<Place | null>(null);
    const [reviews, setReviews] = useState<Review[]>([]);
    const [content, setContent] = useState('');
    const [kindnessScore, setKindnessScore] = useState(3);
    const [sizeScore, setSizeScore] = useState(3);
    const [bigDogScore, setBigDogScore] = useState(3);

    const placeId = Number(id);

    useEffect(() => {
        if (id) {
            getPlace(placeId).then(setPlace);
            getReviews(placeId).then(setReviews);
        }
    }, [id]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await createReview(placeId, { content, kindnessScore, sizeScore, bigDogScore });
        setContent('');
        setKindnessScore(3);
        setSizeScore(3);
        setBigDogScore(3);
        getReviews(placeId).then(setReviews);
    };

    if (!place) return <div>로딩중...</div>;

    return (
        <div>
            <h2>{place.name}</h2>
            <p>{place.description}</p>

            <h3>리뷰 ({reviews.length})</h3>
            <ul>
                {reviews.map((review) => (
                    <li key={review.id}>
                        <div>친절도: {review.kindnessScore} | 매장크기: {review.sizeScore} | 대형견: {review.bigDogScore}</div>
                        <p>{review.content}</p>
                    </li>
                ))}
            </ul>

            <h3>리뷰 작성</h3>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>친절도 (1~5)</label>
                    <input type="number" min={1} max={5} value={kindnessScore} onChange={(e) => setKindnessScore(Number(e.target.value))} />
                </div>
                <div>
                    <label>매장크기 (1~5)</label>
                    <input type="number" min={1} max={5} value={sizeScore} onChange={(e) => setSizeScore(Number(e.target.value))} />
                </div>
                <div>
                    <label>대형견 수용도 (1~5)</label>
                    <input type="number" min={1} max={5} value={bigDogScore} onChange={(e) => setBigDogScore(Number(e.target.value))} />
                </div>
                <div>
                    <label>경험담</label>
                    <textarea value={content} onChange={(e) => setContent(e.target.value)} />
                </div>
                <button type="submit">리뷰 등록</button>
            </form>
        </div>
    );
}

export default PlaceDetail;