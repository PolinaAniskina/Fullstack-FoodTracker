export interface Meal {
    id?: number;
    title: string;
    calories: number;
    protein: number;
    fat: number;
    carbs: number;
    image_url?: string | null;
    user_id?: number;
}