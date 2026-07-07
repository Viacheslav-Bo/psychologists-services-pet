export interface Review {
    reviewer?: string;
    rating?: number;
    comment?: string;
}

export interface Psychologist {
    id: string;
    name: string;
    avatar_url: string;
    experience: string;
    reviews?: Review[];
    price_per_hour: number;
    rating: number;
    license: string;
    specialization: string;
    initial_consultation: string;
    about: string;
}

export type SortValue =
    | "name_asc"
    | "name_desc"
    | "price_asc"
    | "price_desc"
    | "rating_asc"
    | "rating_desc"
    | "default";

export interface SortOption {
    value: SortValue;
    label: string;
}
