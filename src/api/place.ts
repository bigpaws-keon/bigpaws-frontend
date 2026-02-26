import api from './axios';
import type { Place } from '../types/place';

export const getPlaces = async (): Promise<Place[]> => {
    const response = await api.get('/api/places');
    return response.data;
};

export const getPlace = async (id: number): Promise<Place> => {
    const response = await api.get(`/api/places/${id}`);
    return response.data;
};

export const createPlace = async (name: string, description: string): Promise<Place> => {
    const response = await api.post('/api/places', { name, description });
    return response.data;
};