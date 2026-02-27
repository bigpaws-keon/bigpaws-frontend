export interface Review {
    id: number;
    content: string;
    kindnessScore: number;
    sizeScore: number;
    bigDogScore: number;
    nickname: string;
}

export interface ReviewCreateRequest {
    content: string;
    kindnessScore: number;
    sizeScore: number;
    bigDogScore: number;
}
