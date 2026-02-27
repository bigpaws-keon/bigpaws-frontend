import { useState, useEffect } from 'react';
import styles from './ImageModal.module.css';

interface Props {
    images: string[];
    startIndex: number;
    onClose: () => void;
}

function ImageModal({ images, startIndex, onClose }: Props) {
    const [index, setIndex] = useState(startIndex);

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowLeft') setIndex((i) => (i > 0 ? i - 1 : images.length - 1));
            if (e.key === 'ArrowRight') setIndex((i) => (i < images.length - 1 ? i + 1 : 0));
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [images.length, onClose]);

    const prev = () => setIndex((i) => (i > 0 ? i - 1 : images.length - 1));
    const next = () => setIndex((i) => (i < images.length - 1 ? i + 1 : 0));

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <button className={styles.closeBtn} onClick={onClose}>×</button>
                {images.length > 1 && (
                    <button className={styles.arrowLeft} onClick={prev}>‹</button>
                )}
                <img src={images[index]} alt="" className={styles.image} />
                {images.length > 1 && (
                    <button className={styles.arrowRight} onClick={next}>›</button>
                )}
                {images.length > 1 && (
                    <div className={styles.counter}>{index + 1} / {images.length}</div>
                )}
            </div>
        </div>
    );
}

export default ImageModal;
