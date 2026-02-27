export interface Review {
    id: number;
    content: string;
    kindnessScore: number;
    sizeScore: number;
    bigDogScore: number;
}

export interface ReviewCreateRequest {
    content: string;
    kindnessScore: number;
    sizeScore: number;
    bigDogScore: number;
}
