import { useState } from "react";
import { toast } from "react-toastify";
import { useAuth } from "../../hooks/useAuth";
import { useFavorites } from "../../hooks/useFavorites";
import Modal from "../Modal/Modal";
import AppointmentForm from "../AppointmentForm/AppointmentForm";
import type { Psychologist } from "../../types/psychologist";
import styles from "./PsychologistCard.module.css";

interface PsychologistCardProps {
    psychologist: Psychologist;
}

export default function PsychologistCard({ psychologist }: PsychologistCardProps) {
    const {
        name,
        avatar_url: avatarUrl,
        experience,
        license,
        reviews = [],
        price_per_hour: pricePerHour,
        rating,
        specialization,
        initial_consultation: initialConsultation,
        about,
    } = psychologist;

    const { isLoggedIn } = useAuth();
    const { isFavorite, toggleFavorite } = useFavorites();
    const [isExpanded, setIsExpanded] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const favorite = isFavorite(psychologist.id);

    const handleHeartClick = () => {
        if (!isLoggedIn) {
            toast.info(
                "To add a psychologist to your favorites, please log in to your account",
            );
            return;
        }
        toggleFavorite(psychologist.id);
    };

    return (
        <li className={styles.card}>
            <div className={styles.avatarFrame}>
                <img
                    className={styles.avatar}
                    src={avatarUrl}
                    alt={name}
                    width={96}
                    height={96}
                />
                <span className={styles.statusDot} aria-hidden="true" />
            </div>

            <div className={styles.content}>
                <div className={styles.info}>
                    <div className={styles.topRow}>
                        <h3 className={styles.eyebrow}>Psychologist</h3>
                    </div>
                    <div className={styles.rightSide}>
                        <div className={styles.metaRow}>
                            <span className={styles.rating}>
                                <svg width="16" height="16" aria-hidden="true">
                                    <use href="/sprite.svg#star" />
                                </svg>
                                Rating: {rating}
                            </span>
                            <span className={styles.price}>
                                Price / 1 hour:{" "}
                                <span className={styles.priceValue}>
                                    {pricePerHour}$
                                </span>
                            </span>
                        </div>

                        <button
                            type="button"
                            className={`${styles.heartButton} ${favorite ? styles.heartActive : ""}`}
                            onClick={handleHeartClick}
                            aria-label={
                                favorite
                                    ? "Add to favorite"
                                    : "Delete from favorite"
                            }
                            aria-pressed={favorite}
                        >
                            <svg width="26" height="26">
                                <use
                                    href={`/sprite.svg#${
                                        favorite ? "like-filled" : "like"
                                    }`}
                                />
                            </svg>
                        </button>
                    </div>
                </div>

                <div className={styles.mainInfo}>
                    <h3 className={styles.name}>{name}</h3>

                    <div className={styles.stats}>
                        <ul className={styles.statsList}>
                            <li className={styles.statItem}>
                                <span className={styles.label}>
                                    Experience:{" "}
                                </span>
                                <span className={styles.value}>
                                    {experience}
                                </span>
                            </li>

                            <li className={styles.statItem}>
                                <span className={styles.label}>License: </span>
                                <span className={styles.value}>{license}</span>
                            </li>

                            <li className={styles.statItem}>
                                <span className={styles.label}>
                                    Specialization:{" "}
                                </span>
                                <span className={styles.value}>
                                    {specialization}
                                </span>
                            </li>
                            <li className={styles.statItem}>
                                <span className={styles.label}>
                                    Consultation:{" "}
                                </span>
                                <span className={styles.value}>
                                    {initialConsultation}
                                </span>
                            </li>
                        </ul>
                    </div>

                    <p className={styles.about}>{about}</p>

                    {isExpanded && reviews.filter(Boolean).length > 0 && (
                        <ul className={styles.reviews}>
                            {reviews.filter(Boolean).map((review, index) => (
                                <li
                                    key={`${review.reviewer ?? "review"}-${index}`}
                                    className={styles.review}
                                >
                                    <div className={styles.reviewHeader}>
                                        <span className={styles.reviewAvatar}>
                                            {(review.reviewer ?? "?").charAt(0)}
                                        </span>
                                        <div>
                                            <p className={styles.reviewAuthor}>
                                                {review.reviewer ?? "Anonim"}
                                            </p>
                                            <span
                                                className={styles.reviewRating}
                                            >
                                                <svg
                                                    width="14"
                                                    height="14"
                                                    viewBox="0 0 16 16"
                                                    fill="var(--color-star)"
                                                >
                                                    <path d="M8 0l2.245 4.55 5.02.73-3.633 3.54.858 5.003L8 11.45l-4.49 2.373.858-5.004L.735 5.28l5.02-.73z" />
                                                </svg>
                                                {review.rating ?? "—"}
                                            </span>
                                        </div>
                                    </div>
                                    <p className={styles.reviewComment}>
                                        {review.comment ?? ""}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <button
                    type="button"
                    className={styles.readMore}
                    onClick={() => setIsExpanded((prev) => !prev)}
                >
                    {isExpanded ? "Read less" : "Read more"}
                </button>

                {isExpanded && (
                    <button
                        type="button"
                        className={`btn-primary ${styles.btnOrder}`}
                        onClick={() => setIsModalOpen(true)}
                    >
                        Make an appointment
                    </button>
                )}
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <AppointmentForm
                    psychologist={psychologist}
                    onSuccess={() => setIsModalOpen(false)}
                />
            </Modal>
        </li>
    );
}
