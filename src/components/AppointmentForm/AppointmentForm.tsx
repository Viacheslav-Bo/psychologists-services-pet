import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import type { InferType } from "yup";
import { toast } from "react-toastify";
import type { Psychologist } from "../../types/psychologist";
import styles from "./AppointmentForm.module.css";

const MEETING_TIMES = Array.from({ length: 20 }, (_, index) => {
    const totalMinutes = 9 * 60 + index * 30; // з 09:00 до 18:30
    const hours = String(Math.floor(totalMinutes / 60)).padStart(2, "0");
    const minutes = String(totalMinutes % 60).padStart(2, "0");
    return `${hours}:${minutes}`;
});

const schema = yup.object({
    name: yup.string().min(2, "Name is too short").required("Name is required"),

    phone: yup
        .string()
        .min(6, "Please enter a valid phone number")
        .required("Phone number is required"),

    meetingTime: yup.string().required("Please select a meeting time"),

    email: yup
        .string()
        .email("Please enter a valid email address")
        .required("Email is required"),

    comment: yup.string().required("Comment is required"),
});

type AppointmentFormValues = InferType<typeof schema>;

interface FormattedTimeProps {
    time: string;
}

function FormattedTime({ time }: FormattedTimeProps) {
    const [hours, minutes] = time.split(":");
    return (
        <span className={styles.timeDisplay}>
            <span>{hours}</span>
            <span className={styles.timeColon}>:</span>
            <span>{minutes}</span>
        </span>
    );
}

interface AppointmentFormProps {
    psychologist: Psychologist;
    onSuccess: () => void;
}

export default function AppointmentForm({ psychologist, onSuccess }: AppointmentFormProps) {
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<AppointmentFormValues>({
        resolver: yupResolver(schema),
        defaultValues: { meetingTime: "" },
    });

    const meetingTime = watch("meetingTime");
    const [isTimeOpen, setIsTimeOpen] = useState(false);
    const timeRef = useRef<HTMLDivElement | null>(null);
    const timeMenuRef = useRef<HTMLUListElement | null>(null);

    const getNearestTimeIndex = () => {
        const now = new Date();
        const currentMinutes = now.getHours() * 60 + now.getMinutes();

        const index = MEETING_TIMES.findIndex((time) => {
            const [h, m] = time.split(":").map(Number);
            return h * 60 + m >= currentMinutes;
        });

        return index === -1 ? MEETING_TIMES.length - 1 : index;
    };

    useEffect(() => {
        register("meetingTime");
    }, [register]);

    useEffect(() => {
        if (!isTimeOpen) return undefined;

        const handleClickOutside = (event: MouseEvent) => {
            if (
                timeRef.current &&
                !timeRef.current.contains(event.target as Node)
            ) {
                setIsTimeOpen(false);
            }
        };
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setIsTimeOpen(false);
        };

        document.addEventListener("mousedown", handleClickOutside, true);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside, true);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isTimeOpen]);

    useEffect(() => {
        if (!isTimeOpen || !timeMenuRef.current) return;

        const targetTime = meetingTime || MEETING_TIMES[getNearestTimeIndex()];
        const targetIndex = MEETING_TIMES.indexOf(targetTime);
        const items = timeMenuRef.current.querySelectorAll(
            `.${styles.timeOption}`,
        );
        const targetItem = items[targetIndex];

        if (targetItem) {
            targetItem.scrollIntoView({ block: "center" });
        }
    }, [isTimeOpen]);

    const handleTimePick = (time: string) => {
        setValue("meetingTime", time, { shouldValidate: true });
        setIsTimeOpen(false);
    };

    const onSubmit = async () => {
        await new Promise((resolve) => setTimeout(resolve, 400));

        toast.success(
            "Your appointment request has been submitted! The psychologist will contact you shortly.",
        );

        reset();
        onSuccess();
    };

    return (
        <div className={styles.wrapper}>
            <div className={styles.mainInfo}>
                <div className={styles.mainTitle}>
                    <h2 className={styles.title}>
                        Make an appointment with a psychologist
                    </h2>
                    <p className={styles.subtitle}>
                        You are on the verge of changing your life for the
                        better. Fill out the short form below to book your
                        personal appointment with a professional psychologist.
                        We guarantee confidentiality and respect for your
                        privacy.
                    </p>
                </div>

                <div className={styles.psychologistRow}>
                    <img
                        className={styles.avatar}
                        src={psychologist.avatar_url}
                        alt={psychologist.name}
                        width={44}
                        height={44}
                    />
                    <div>
                        <p className={styles.psychologistLabel}>
                            Your psychologist
                        </p>
                        <p className={styles.psychologistName}>
                            {psychologist.name}
                        </p>
                    </div>
                </div>

                <form
                    className={styles.form}
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                >
                    <div className={styles.fields}>
                        <div className={styles.field}>
                            <input
                                className={styles.input}
                                type="text"
                                placeholder="Name"
                                {...register("name")}
                            />
                            {errors.name && (
                                <span className={styles.error}>
                                    {errors.name.message}
                                </span>
                            )}
                        </div>

                        <div className={styles.row}>
                            <div className={styles.field}>
                                <input
                                    className={styles.input}
                                    type="tel"
                                    placeholder="+380"
                                    {...register("phone")}
                                />
                                {errors.phone && (
                                    <span className={styles.error}>
                                        {errors.phone.message}
                                    </span>
                                )}
                            </div>

                            <div className={styles.field}>
                                <div
                                    className={styles.timeWrapper}
                                    ref={timeRef}
                                >
                                    <button
                                        type="button"
                                        className={styles.timeTrigger}
                                        onClick={() =>
                                            setIsTimeOpen((prev) => !prev)
                                        }
                                    >
                                        <FormattedTime
                                            time={meetingTime || "00:00"}
                                        />
                                        <svg
                                            width="18"
                                            height="18"
                                            viewBox="0 0 18 18"
                                            fill="none"
                                        >
                                            <circle
                                                cx="9"
                                                cy="9"
                                                r="7.5"
                                                stroke="currentColor"
                                                strokeWidth="1.4"
                                            />
                                            <path
                                                d="M9 5v4l2.6 2.6"
                                                stroke="currentColor"
                                                strokeWidth="1.4"
                                                strokeLinecap="round"
                                            />
                                        </svg>
                                    </button>

                                    {isTimeOpen && (
                                        <ul
                                            className={styles.timeMenu}
                                            ref={timeMenuRef}
                                        >
                                            <li
                                                className={styles.timeMenuTitle}
                                            >
                                                Meeting time
                                            </li>
                                            {MEETING_TIMES.map((time) => (
                                                <li key={time}>
                                                    <button
                                                        type="button"
                                                        className={`${styles.timeOption} ${
                                                            time === meetingTime
                                                                ? styles.timeOptionActive
                                                                : ""
                                                        }`}
                                                        onClick={() =>
                                                            handleTimePick(time)
                                                        }
                                                    >
                                                        <FormattedTime
                                                            time={time}
                                                        />
                                                    </button>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                                {errors.meetingTime && (
                                    <span className={styles.error}>
                                        {errors.meetingTime.message}
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className={styles.field}>
                            <input
                                className={styles.input}
                                type="email"
                                placeholder="Email"
                                {...register("email")}
                            />
                            {errors.email && (
                                <span className={styles.error}>
                                    {errors.email.message}
                                </span>
                            )}
                        </div>

                        <div className={styles.field}>
                            <textarea
                                className={styles.textarea}
                                rows={4}
                                placeholder="Comment"
                                {...register("comment")}
                            />
                            {errors.comment && (
                                <span className={styles.error}>
                                    {errors.comment.message}
                                </span>
                            )}
                        </div>
                    </div>

                    <button
                        type="submit"
                        className={`btn-primary ${styles.sendButton}`}
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Sending..." : "Send"}
                    </button>
                </form>
            </div>
        </div>
    );
}
