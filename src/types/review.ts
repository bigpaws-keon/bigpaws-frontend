export interface Review {
    id: number;
    content: string;
    kindnessScore: number;
    sizeScore: number;
    bigDogScore: number;
    nickname: string;
    imageUrls: string[];
}

export interface ReviewCreateRequest {
    content: string;
    kindnessScore: number;
    sizeScore: number;
    bigDogScore: number;
}
