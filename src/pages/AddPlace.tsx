import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPlace } from '../api/place';

function AddPlace() {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const place = await createPlace(name, description);
        navigate(`/places/${place.id}`);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>장소 이름</label>
                <input value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
                <label>설명</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>
            <button type="submit">등록</button>
        </form>
    );
}

export default AddPlace;
