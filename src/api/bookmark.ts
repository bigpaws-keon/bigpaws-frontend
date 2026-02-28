import api from './axios';

export const toggleBookmark = async (placeId: number): Promise<{ bookmarked: boolean }> => {
    const response = await api.post(`/api/bookmarks/${placeId}`);
    return response.data;
};

export const isBookmarked = async (placeId: number): Promise<{ bookmarked: boolean }> => {
    const response = await api.get(`/api/bookmarks/${placeId}`);
    return response.data;
};

export const getMyBookmarks = async (): Promise<number[]> => {
    const response = await api.get('/api/bookmarks/my');
    return response.data;
};
