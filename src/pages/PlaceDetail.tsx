import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPlace } from '../api/place';
import { getReviews, createReview, updateReview, deleteReview } from '../api/review';
import { toggleBookmark, isBookmarked } from '../api/bookmark';
import { getVisitPlans, createVisitPlan, deleteVisitPlan } from '../api/visitPlan';
import { useAppSelector } from '../store/hooks';
import { CATEGORY_LABEL } from '../constants/place';
import ImageModal from '../components/ImageModal/ImageModal';
import type { Place } from '../types/place';
import type { Review } from '../types/review';
import type { VisitPlan } from '../types/visitPlan';
import styles from './PlaceDetail.module.css';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const DOG_SIZES = [
    { value: 'SMALL', label: '소형' },
    { value: 'MEDIUM', label: '중형' },
    { value: 'LARGE', label: '대형' },
];

function PlaceDetail() {
    const { id } = useParams();
    const [place, setPlace] = useState<Place | null>(null);
    const [reviews, setReviews] = useState<Review[]>([]);
    const [content, setContent] = useState('');
    const [kindnessScore, setKindnessScore] = useState(3);
    const [sizeScore, setSizeScore] = useState(3);
    const [bigDogScore, setBigDogScore] = useState(3);
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
    const [previews, setPreviews] = useState<string[]>([]);

    // 북마크 상태
    const [bookmarked, setBookmarked] = useState(false);

    // 리뷰 수정 상태
    const [editingReviewId, setEditingReviewId] = useState<number | null>(null);
    const [editContent, setEditContent] = useState('');
    const [editKindness, setEditKindness] = useState(3);
    const [editSize, setEditSize] = useState(3);
    const [editBigDog, setEditBigDog] = useState(3);

    // 방문 예고 상태
    const [visitPlans, setVisitPlans] = useState<VisitPlan[]>([]);
    const [showVisitForm, setShowVisitForm] = useState(false);
    const [visitDate, setVisitDate] = useState('');
    const [dogName, setDogName] = useState('');
    const [dogBreed, setDogBreed] = useState('');
    const [dogSize, setDogSize] = useState('LARGE');
    const [visitMemo, setVisitMemo] = useState('');

    // 이미지 모달 상태
    const [modalImages, setModalImages] = useState<string[]>([]);
    const [modalIndex, setModalIndex] = useState(0);
    const [modalOpen, setModalOpen] = useState(false);

    const { user } = useAppSelector((state) => state.auth);
    const placeId = Number(id);

    useEffect(() => {
        if (id) {
            getPlace(placeId).then(setPlace);
            getReviews(placeId).then(setReviews);
            getVisitPlans(placeId).then(setVisitPlans);
            if (user) {
                isBookmarked(placeId).then((res) => setBookmarked(res.bookmarked)).catch(() => {});
            }
        }
    }, [id, user]);

    // 북마크 토글
    const handleToggleBookmark = async () => {
        const res = await toggleBookmark(placeId);
        setBookmarked(res.bookmarked);
    };

    // 파일 관련
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newFiles = Array.from(e.target.files || []);
        const combined = [...selectedFiles, ...newFiles].slice(0, 5);
        setSelectedFiles(combined);
        const newPreviews = newFiles.map((f) => URL.createObjectURL(f));
        setPreviews((prev) => [...prev, ...newPreviews].slice(0, 5));
        e.target.value = '';
    };

    const removeFile = (index: number) => {
        URL.revokeObjectURL(previews[index]);
        setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
        setPreviews((prev) => prev.filter((_, i) => i !== index));
    };

    // 리뷰 작성
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await createReview(
            placeId,
            { content, kindnessScore, sizeScore, bigDogScore },
            selectedFiles.length > 0 ? selectedFiles : undefined,
        );
        setContent('');
        setKindnessScore(3);
        setSizeScore(3);
        setBigDogScore(3);
        setSelectedFiles([]);
        previews.forEach((p) => URL.revokeObjectURL(p));
        setPreviews([]);
        getReviews(placeId).then(setReviews);
    };

    // 리뷰 수정
    const startEdit = (review: Review) => {
        setEditingReviewId(review.id);
        setEditContent(review.content);
        setEditKindness(review.kindnessScore);
        setEditSize(review.sizeScore);
        setEditBigDog(review.bigDogScore);
    };

    const handleUpdate = async () => {
        if (editingReviewId === null) return;
        await updateReview(placeId, editingReviewId, {
            content: editContent,
            kindnessScore: editKindness,
            sizeScore: editSize,
            bigDogScore: editBigDog,
        });
        setEditingReviewId(null);
        getReviews(placeId).then(setReviews);
    };

    // 리뷰 삭제
    const handleDelete = async (reviewId: number) => {
        if (!confirm('리뷰를 삭제하시겠습니까?')) return;
        await deleteReview(placeId, reviewId);
        getReviews(placeId).then(setReviews);
    };

    // 방문 예고 등록
    const handleVisitSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await createVisitPlan(placeId, { visitDate, dogName, dogBreed, dogSize, memo: visitMemo });
        setShowVisitForm(false);
        setVisitDate('');
        setDogName('');
        setDogBreed('');
        setDogSize('LARGE');
        setVisitMemo('');
        getVisitPlans(placeId).then(setVisitPlans);
    };

    // 방문 예고 삭제
    const handleVisitDelete = async (planId: number) => {
        if (!confirm('방문 예고를 취소하시겠습니까?')) return;
        await deleteVisitPlan(planId);
        getVisitPlans(placeId).then(setVisitPlans);
    };

    const openModal = (images: string[], startIndex: number) => {
        setModalImages(images);
        setModalIndex(startIndex);
        setModalOpen(true);
    };

    const allImages = reviews.flatMap((r) =>
        (r.imageUrls || []).map((url) => API_BASE + url),
    );

    const formatDate = (dateStr: string) => {
        const d = new Date(dateStr);
        return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
    };

    if (!place) return <div>로딩중...</div>;

    return (
        <div className={styles.container}>
            <Link to="/" className={styles.back}>← 목록으로</Link>

            <div className={styles.header}>
                <div className={styles.headerTop}>
                    <div className={styles.meta}>
                        <span className={styles.badge}>{CATEGORY_LABEL[place.category] || place.category}</span>
                        <span className={styles.location}>
                            {[place.region, place.district, place.neighborhood].filter(Boolean).join(' ')}
                        </span>
                    </div>
                    {user && (
                        <button
                            className={`${styles.bookmarkBtn} ${bookmarked ? styles.bookmarked : ''}`}
                            onClick={handleToggleBookmark}
                        >
                            {bookmarked ? '❤️' : '🤍'} 찜
                        </button>
                    )}
                </div>
                <h2>{place.name}</h2>
                <p>{place.description}</p>
                {place.mapUrl && (
                    <a href={place.mapUrl} target="_blank" rel="noopener noreferrer" className={styles.mapLink}>
                        지도에서 보기
                    </a>
                )}
            </div>

            {/* 방문 예고 */}
            <div className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h3>방문 예고 ({visitPlans.length})</h3>
                    {user && (
                        <button className={styles.smallBtn} onClick={() => setShowVisitForm(!showVisitForm)}>
                            {showVisitForm ? '취소' : '+ 방문 예고하기'}
                        </button>
                    )}
                </div>

                {showVisitForm && (
                    <form onSubmit={handleVisitSubmit} className={styles.visitForm}>
                        <div className={styles.visitRow}>
                            <div className={styles.field}>
                                <label>방문 일시</label>
                                <input type="datetime-local" value={visitDate} onChange={(e) => setVisitDate(e.target.value)} required />
                            </div>
                            <div className={styles.field}>
                                <label>반려견 이름</label>
                                <input value={dogName} onChange={(e) => setDogName(e.target.value)} placeholder="예: 초코" required />
                            </div>
                            <div className={styles.field}>
                                <label>견종</label>
                                <input value={dogBreed} onChange={(e) => setDogBreed(e.target.value)} placeholder="예: 골든리트리버" />
                            </div>
                            <div className={styles.field}>
                                <label>크기</label>
                                <select value={dogSize} onChange={(e) => setDogSize(e.target.value)}>
                                    {DOG_SIZES.map((s) => (
                                        <option key={s.value} value={s.value}>{s.label}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className={styles.field}>
                            <label>메모 (선택)</label>
                            <input value={visitMemo} onChange={(e) => setVisitMemo(e.target.value)} placeholder="예: 오후 3시쯤 갈 예정이에요" />
                        </div>
                        <button type="submit" className={styles.submitBtn}>예고 등록</button>
                    </form>
                )}

                {visitPlans.length > 0 ? (
                    <ul className={styles.visitList}>
                        {visitPlans.map((plan) => (
                            <li key={plan.id} className={styles.visitItem}>
                                <div className={styles.visitInfo}>
                                    <span className={styles.visitDate}>{formatDate(plan.visitDate)}</span>
                                    <span className={styles.visitUser}>
                                        <strong>{plan.nickname}</strong>님 ·
                                        {plan.dogName} ({plan.dogBreed || '견종 미입력'}, {DOG_SIZES.find(s => s.value === plan.dogSize)?.label || plan.dogSize})
                                    </span>
                                    {plan.memo && <span className={styles.visitMemo}>{plan.memo}</span>}
                                </div>
                                {user && plan.nickname === user.nickname && (
                                    <button className={styles.deleteBtn} onClick={() => handleVisitDelete(plan.id)}>취소</button>
                                )}
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className={styles.empty}>예정된 방문이 없습니다.</p>
                )}
            </div>

            {/* 사진 갤러리 */}
            {allImages.length > 0 && (
                <div className={styles.section}>
                    <h3>사진 ({allImages.length})</h3>
                    <div className={styles.gallery}>
                        {allImages.map((url, i) => (
                            <img
                                key={i}
                                src={url}
                                alt=""
                                className={styles.galleryImage}
                                onClick={() => openModal(allImages, i)}
                            />
                        ))}
                    </div>
                </div>
            )}

            {/* 리뷰 목록 */}
            <div className={styles.section}>
                <h3>리뷰 ({reviews.length})</h3>
                {reviews.length === 0 ? (
                    <p className={styles.empty}>아직 리뷰가 없습니다. 첫 리뷰를 작성해주세요!</p>
                ) : (
                    <ul className={styles.reviewList}>
                        {reviews.map((review) => {
                            const reviewImages = (review.imageUrls || []).map((url) => API_BASE + url);
                            const isEditing = editingReviewId === review.id;
                            const isOwner = user && review.nickname === user.nickname;

                            return (
                                <li key={review.id} className={styles.reviewItem}>
                                    {isEditing ? (
                                        <div className={styles.editForm}>
                                            <div className={styles.scoreInputs}>
                                                <div className={styles.field}>
                                                    <label>친절도</label>
                                                    <input type="number" min={1} max={5} value={editKindness} onChange={(e) => setEditKindness(Number(e.target.value))} />
                                                </div>
                                                <div className={styles.field}>
                                                    <label>매장크기</label>
                                                    <input type="number" min={1} max={5} value={editSize} onChange={(e) => setEditSize(Number(e.target.value))} />
                                                </div>
                                                <div className={styles.field}>
                                                    <label>대형견</label>
                                                    <input type="number" min={1} max={5} value={editBigDog} onChange={(e) => setEditBigDog(Number(e.target.value))} />
                                                </div>
                                            </div>
                                            <textarea value={editContent} onChange={(e) => setEditContent(e.target.value)} rows={3} />
                                            <div className={styles.editActions}>
                                                <button className={styles.submitBtn} onClick={handleUpdate}>저장</button>
                                                <button className={styles.cancelBtn} onClick={() => setEditingReviewId(null)}>취소</button>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className={styles.reviewBody}>
                                            <div className={styles.reviewContent}>
                                                <div className={styles.reviewHeader}>
                                                    <span className={styles.reviewer}>{review.nickname}</span>
                                                    <div className={styles.scores}>
                                                        <span>친절도 {review.kindnessScore}</span>
                                                        <span>매장크기 {review.sizeScore}</span>
                                                        <span>대형견 {review.bigDogScore}</span>
                                                    </div>
                                                </div>
                                                <p>{review.content}</p>
                                                {isOwner && (
                                                    <div className={styles.reviewActions}>
                                                        <button onClick={() => startEdit(review)}>수정</button>
                                                        <button onClick={() => handleDelete(review.id)}>삭제</button>
                                                    </div>
                                                )}
                                            </div>
                                            {reviewImages.length > 0 && (
                                                <div className={styles.reviewThumbnail} onClick={() => openModal(reviewImages, 0)}>
                                                    <img src={reviewImages[0]} alt="" />
                                                    {reviewImages.length > 1 && (
                                                        <span className={styles.imageCount}>+{reviewImages.length - 1}</span>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                )}
            </div>

            {/* 리뷰 작성 */}
            {user ? (
                <div className={styles.section}>
                    <h3>리뷰 작성</h3>
                    <form onSubmit={handleSubmit} className={styles.form}>
                        <div className={styles.scoreInputs}>
                            <div className={styles.field}>
                                <label>친절도 (1~5)</label>
                                <input type="number" min={1} max={5} value={kindnessScore} onChange={(e) => setKindnessScore(Number(e.target.value))} />
                            </div>
                            <div className={styles.field}>
                                <label>매장크기 (1~5)</label>
                                <input type="number" min={1} max={5} value={sizeScore} onChange={(e) => setSizeScore(Number(e.target.value))} />
                            </div>
                            <div className={styles.field}>
                                <label>대형견 수용도 (1~5)</label>
                                <input type="number" min={1} max={5} value={bigDogScore} onChange={(e) => setBigDogScore(Number(e.target.value))} />
                            </div>
                        </div>
                        <div className={styles.field}>
                            <label>경험담</label>
                            <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={4} />
                        </div>
                        <div className={styles.field}>
                            <label>사진 (최대 5장)</label>
                            <input type="file" accept="image/*" multiple onChange={handleFileChange} />
                            {previews.length > 0 && (
                                <div className={styles.previewRow}>
                                    {previews.map((src, i) => (
                                        <div key={i} className={styles.previewItem}>
                                            <img src={src} alt="" />
                                            <button type="button" className={styles.removeBtn} onClick={() => removeFile(i)}>×</button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                        <button type="submit" className={styles.submitBtn}>리뷰 등록</button>
                    </form>
                </div>
            ) : (
                <p className={styles.loginPrompt}>
                    <Link to="/login">로그인</Link> 후 리뷰를 작성할 수 있습니다.
                </p>
            )}

            {modalOpen && (
                <ImageModal
                    images={modalImages}
                    startIndex={modalIndex}
                    onClose={() => setModalOpen(false)}
                />
            )}
        </div>
    );
}

export default PlaceDetail;
