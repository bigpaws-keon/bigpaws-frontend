import { useEffect, useState, useCallback } from 'react';
import type { Place, PlaceSearchParams } from '../../types/place';
import styles from './Places.module.css'
import { getPlaces } from '../../api/place';
import { Link } from 'react-router-dom';
import PlaceCard from '../PlaceCard/PlaceCard';
import { useAppSelector } from '../../store/hooks';
import { CATEGORIES, REGIONS } from '../../constants/place';

function Places() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('');
  const [region, setRegion] = useState('');
  const [sort, setSort] = useState('latest');
  const { user } = useAppSelector((state) => state.auth);

  const fetchPlaces = useCallback(() => {
    const params: PlaceSearchParams = {};
    if (keyword.trim()) params.keyword = keyword.trim();
    if (category) params.category = category;
    if (region) params.region = region;
    if (sort) params.sort = sort;
    getPlaces(params).then(setPlaces);
  }, [keyword, category, region, sort]);

  useEffect(() => {
    fetchPlaces();
  }, [fetchPlaces]);

  const handleKeywordSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchPlaces();
  };

  const clearFilters = () => {
    setKeyword('');
    setCategory('');
    setRegion('');
    setSort('latest');
  };

  const hasFilters = keyword || category || region || sort !== 'latest';

  return (
    <div className={styles.places}>
      <div className={styles.toolbar}>
        {user && <Link to="/places/new" className={styles.button}>등록하기</Link>}
      </div>

      {/* 검색바 */}
      <form onSubmit={handleKeywordSearch} className={styles.searchBar}>
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="장소명으로 검색..."
          className={styles.searchInput}
        />
        <button type="submit" className={styles.searchBtn}>검색</button>
      </form>

      {/* 필터 + 정렬 */}
      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className={styles.filterSelect}>
            <option value="">전체 카테고리</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>{cat.label}</option>
            ))}
          </select>

          <select value={region} onChange={(e) => setRegion(e.target.value)} className={styles.filterSelect}>
            <option value="">전체 지역</option>
            {Object.keys(REGIONS).map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>

          <select value={sort} onChange={(e) => setSort(e.target.value)} className={styles.filterSelect}>
            <option value="latest">최신순</option>
            <option value="rating">평점순</option>
            <option value="reviews">리뷰 많은순</option>
          </select>
        </div>

        {hasFilters && (
          <button onClick={clearFilters} className={styles.clearBtn}>필터 초기화</button>
        )}
      </div>

      {/* 결과 */}
      <p className={styles.resultCount}>{places.length}개의 장소</p>

      <div className={styles.grid}>
        {places.length > 0 ? (
          places.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))
        ) : (
          <p className={styles.empty}>검색 결과가 없습니다.</p>
        )}
      </div>
    </div>
  );
}

export default Places
