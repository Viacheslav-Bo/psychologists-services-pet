import { useEffect, useMemo, useRef, useState } from "react";
import { fetchAllPsychologists } from "../../services/psychologistsApi";
import { useFavorites } from "../../hooks/useFavorites";
import { SORT_OPTIONS, sortPsychologists } from "../../utils/sortOptions";
import PsychologistCard from "../../components/PsychologistCard/PsychologistCard";
import Loader from "../../components/Loader/Loader";
import type { Psychologist, SortValue } from "../../types/psychologist";
import styles from "../Psychologists/Psychologists.module.css";

const PAGE_SIZE = 3;

export default function Favorites() {
    const { favoriteIds } = useFavorites();
    const [psychologists, setPsychologists] = useState<Psychologist[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [sortBy, setSortBy] = useState<SortValue>("name_asc");
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        let isMounted = true;
        fetchAllPsychologists()
            .then((data) => {
                if (isMounted) setPsychologists(data);
            })
            .finally(() => {
                if (isMounted) setIsLoading(false);
            });
        return () => {
            isMounted = false;
        };
    }, []);

    useEffect(() => {
        if (!isDropdownOpen) return undefined;

        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsDropdownOpen(false);
            }
        };
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setIsDropdownOpen(false);
        };

        document.addEventListener("mousedown", handleClickOutside, true);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside, true);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isDropdownOpen]);

    const favoritePsychologists = psychologists.filter((item) =>
        favoriteIds.includes(item.id),
    );

    const sortedFavorites = useMemo(
        () => sortPsychologists(favoritePsychologists, sortBy),
        [favoritePsychologists, sortBy],
    );

    const visibleFavorites = sortedFavorites.slice(0, visibleCount);
    const hasMore = visibleCount < sortedFavorites.length;

    const selectedOption = SORT_OPTIONS.find(
        (option) => option.value === sortBy,
    );

    const handleSelect = (value: SortValue) => {
        setSortBy(value);
        setVisibleCount(PAGE_SIZE);
        setIsDropdownOpen(false);
    };

    return (
        <section className={`container ${styles.section}`}>
            {!isLoading && favoritePsychologists.length > 0 && (
                <div className={styles.toolbar} ref={dropdownRef}>
                    <span className={styles.sortLabel}>Filters</span>

                    <div className={styles.dropdown}>
                        <button
                            type="button"
                            className={styles.sortSelect}
                            onClick={() => setIsDropdownOpen((prev) => !prev)}
                            aria-haspopup="listbox"
                            aria-expanded={isDropdownOpen}
                        >
                            <span>{selectedOption?.label}</span>
                            <svg
                                className={`${styles.chevron} ${isDropdownOpen ? styles.chevronOpen : ""}`}
                                width="14"
                                height="8"
                                viewBox="0 0 14 8"
                                fill="none"
                            >
                                <path
                                    d="M1 1l6 6 6-6"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </button>

                        {isDropdownOpen && (
                            <ul className={styles.dropdownMenu} role="listbox">
                                {SORT_OPTIONS.map((option) => (
                                    <li
                                        key={option.value}
                                        role="option"
                                        aria-selected={option.value === sortBy}
                                    >
                                        <button
                                            type="button"
                                            className={`${styles.dropdownOption} ${
                                                option.value === sortBy
                                                    ? styles.dropdownOptionActive
                                                    : ""
                                            }`}
                                            onClick={() =>
                                                handleSelect(option.value)
                                            }
                                        >
                                            {option.label}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            )}

            {isLoading && <Loader />}

            {!isLoading && favoritePsychologists.length === 0 && (
                <p className={styles.empty}>
                    You don't have any psychologists selected yet. Go to the
                    Psychologists page and click the heart to add someone to
                    your favorites.
                </p>
            )}

            {!isLoading && visibleFavorites.length > 0 && (
                <ul className={styles.list}>
                    {visibleFavorites.map((psychologist) => (
                        <PsychologistCard
                            key={psychologist.id}
                            psychologist={psychologist}
                        />
                    ))}
                </ul>
            )}

            {hasMore && (
                <button
                    type="button"
                    className={`btn-primary ${styles.loadMore}`}
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                >
                    Load more
                </button>
            )}
        </section>
    );
}
