import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPlace } from '../api/place';
import { CATEGORIES, REGIONS } from '../constants/place';
import styles from './AddPlace.module.css';

function AddPlace() {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [region, setRegion] = useState('');
    const [district, setDistrict] = useState('');
    const [neighborhood, setNeighborhood] = useState('');
    const [mapUrl, setMapUrl] = useState('');

    const districts = region ? REGIONS[region] || {} : {};
    const neighborhoods = district ? districts[district] || [] : [];

    const handleRegionChange = (value: string) => {
        setRegion(value);
        setDistrict('');
        setNeighborhood('');
    };

    const handleDistrictChange = (value: string) => {
        setDistrict(value);
        setNeighborhood('');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const place = await createPlace({
            name, description, category, region, district, neighborhood, mapUrl,
        });
        navigate(`/places/${place.id}`);
    };

    return (
        <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.field}>
                <label>장소 이름</label>
                <input value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className={styles.field}>
                <label>카테고리</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)} required>
                    <option value="">선택하세요</option>
                    {CATEGORIES.map((cat) => (
                        <option key={cat.value} value={cat.value}>{cat.label}</option>
                    ))}
                </select>
            </div>
            <div className={styles.locationRow}>
                <div className={styles.field}>
                    <label>시/도</label>
                    <select value={region} onChange={(e) => handleRegionChange(e.target.value)} required>
                        <option value="">선택</option>
                        {Object.keys(REGIONS).map((r) => (
                            <option key={r} value={r}>{r}</option>
                        ))}
                    </select>
                </div>
                <div className={styles.field}>
                    <label>구/군</label>
                    <select value={district} onChange={(e) => handleDistrictChange(e.target.value)} required disabled={!region}>
                        <option value="">선택</option>
                        {Object.keys(districts).map((d) => (
                            <option key={d} value={d}>{d}</option>
                        ))}
                    </select>
                </div>
                <div className={styles.field}>
                    <label>동/읍/면</label>
                    <select value={neighborhood} onChange={(e) => setNeighborhood(e.target.value)} disabled={!district}>
                        <option value="">선택 (선택사항)</option>
                        {neighborhoods.map((n) => (
                            <option key={n} value={n}>{n}</option>
                        ))}
                    </select>
                </div>
            </div>
            <div className={styles.field}>
                <label>지도 URL (네이버/카카오 지도 링크)</label>
                <input value={mapUrl} onChange={(e) => setMapUrl(e.target.value)} placeholder="https://map.naver.com/..." />
            </div>
            <div className={styles.field}>
                <label>설명</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} required />
            </div>
            <button type="submit" className={styles.submitBtn}>등록</button>
        </form>
    );
}

export default AddPlace;
