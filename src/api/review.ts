import api from './axios';
import type { Review, ReviewCreateRequest } from '../types/review';

export const getReviews = async (placeId: number): Promise<Review[]> => {
    const response = await api.get(`/api/places/${placeId}/reviews`);
    return response.data;
};

export const createReview = async (placeId: number, request: ReviewCreateRequest): Promise<Review> => {
    const response = await api.post(`/api/places/${placeId}/reviews`, request);
    return response.data;
};
