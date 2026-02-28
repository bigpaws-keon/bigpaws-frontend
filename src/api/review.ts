import api from './axios';
import type { Review, ReviewCreateRequest } from '../types/review';

export const getReviews = async (placeId: number): Promise<Review[]> => {
    const response = await api.get(`/api/places/${placeId}/reviews`);
    return response.data;
};

export const createReview = async (
    placeId: number,
    request: ReviewCreateRequest,
    images?: File[],
): Promise<Review> => {
    const formData = new FormData();
    formData.append('review', new Blob([JSON.stringify(request)], { type: 'application/json' }));

    if (images) {
        images.forEach((file) => formData.append('images', file));
    }

    const response = await api.post(`/api/places/${placeId}/reviews`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
};

export const updateReview = async (
    placeId: number,
    reviewId: number,
    request: ReviewCreateRequest,
): Promise<Review> => {
    const response = await api.put(`/api/places/${placeId}/reviews/${reviewId}`, request);
    return response.data;
};

export const deleteReview = async (placeId: number, reviewId: number): Promise<void> => {
    await api.delete(`/api/places/${placeId}/reviews/${reviewId}`);
};
