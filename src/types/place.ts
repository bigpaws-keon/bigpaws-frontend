export interface Place {
    id: number;
    name: string;
    description: string;
    category: string;
    region: string;
    district: string;
    neighborhood: string | null;
    mapUrl: string | null;
    avgKindnessScore: number;
    avgSizeScore: number;
    avgBigDogScore: number;
    overallScore: number;
    reviewCount: number;
}

export interface PlaceCreateRequest {
    name: string;
    description: string;
    category: string;
    region: string;
    district: string;
    neighborhood: string;
    mapUrl: string;
}

export interface PlaceSearchParams {
    keyword?: string;
    category?: string;
    region?: string;
    sort?: string;
}