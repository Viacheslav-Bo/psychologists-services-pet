import type { Psychologist, SortOption, SortValue } from "../types/psychologist";

export const SORT_OPTIONS: SortOption[] = [
    { value: "name_asc", label: "A to Z" },
    { value: "name_desc", label: "Z to A" },
    { value: "price_asc", label: "Less than 10$" },
    { value: "price_desc", label: "Greater than 10$" },
    { value: "rating_desc", label: "Popular" },
    { value: "rating_asc", label: "Not popular" },
    { value: "default", label: "Show all" },
];

export function sortPsychologists(
    list: Psychologist[],
    sortBy: SortValue,
): Psychologist[] {
    const sorted = [...list];
    switch (sortBy) {
        case "name_asc":
            return sorted.sort((a, b) => a.name.localeCompare(b.name));
        case "name_desc":
            return sorted.sort((a, b) => b.name.localeCompare(a.name));
        case "price_asc":
            return sorted.sort((a, b) => a.price_per_hour - b.price_per_hour);
        case "price_desc":
            return sorted.sort((a, b) => b.price_per_hour - a.price_per_hour);
        case "rating_asc":
            return sorted.sort((a, b) => a.rating - b.rating);
        case "rating_desc":
            return sorted.sort((a, b) => b.rating - a.rating);
        default:
            return sorted;
    }
}
