export interface VisitPlan {
    id: number;
    nickname: string;
    placeId: number;
    placeName: string;
    visitDate: string;
    dogName: string;
    dogBreed: string;
    dogSize: string;
    memo: string;
}

export interface VisitPlanRequest {
    visitDate: string;
    dogName: string;
    dogBreed: string;
    dogSize: string;
    memo: string;
}
