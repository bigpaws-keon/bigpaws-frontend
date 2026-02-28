import api from './axios';
import type { VisitPlan, VisitPlanRequest } from '../types/visitPlan';

export const getVisitPlans = async (placeId: number): Promise<VisitPlan[]> => {
    const response = await api.get(`/api/places/${placeId}/visits`);
    return response.data;
};

export const createVisitPlan = async (placeId: number, request: VisitPlanRequest): Promise<VisitPlan> => {
    const response = await api.post(`/api/places/${placeId}/visits`, request);
    return response.data;
};

export const getMyVisitPlans = async (): Promise<VisitPlan[]> => {
    const response = await api.get('/api/my/visits');
    return response.data;
};

export const deleteVisitPlan = async (planId: number): Promise<void> => {
    await api.delete(`/api/visits/${planId}`);
};
