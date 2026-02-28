import api from './axios';
import type { Place, PlaceCreateRequest, PlaceSearchParams } from '../types/place';

export const getPlaces = async (params?: PlaceSearchParams): Promise<Place[]> => {
    const response = await api.get('/api/places', { params });
    return response.data;
};

export const getPlace = async (id: number): Promise<Place> => {
    const response = await api.get(`/api/places/${id}`);
    return response.data;
};

export const createPlace = async (request: PlaceCreateRequest): Promise<Place> => {
    const response = await api.post('/api/places', request);
    return response.data;
};