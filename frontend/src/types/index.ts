export interface Meal {
    id: string;
    title: string;
    calories: number;
    protein: number;
    fat: number;
    carbs: number;
    imageUrl?: string;
    time: string;
}