import { useParams } from 'react-router-dom';

function PlaceDetail() {
    const { id } = useParams();

    return (
        <div>
            <h2>장소 상세 (ID: {id})</h2>
            {/* 나중에 API 연동 */}
        </div>
    );
}

export default PlaceDetail;