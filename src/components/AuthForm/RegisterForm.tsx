import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "react-toastify";
import { useAuth } from "../../hooks/useAuth";
import { registerSchema, type RegisterFormValues } from "./schemas";
import styles from "./AuthForm.module.css";

interface RegisterFormProps {
    onSuccess: () => void;
    onSwitchToLogin: () => void;
}

export default function RegisterForm({ onSuccess, onSwitchToLogin }: RegisterFormProps) {
    const { register: registerUser } = useAuth();
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<RegisterFormValues>({ resolver: yupResolver(registerSchema) });

    const onSubmit = async (values: RegisterFormValues) => {
        try {
            await registerUser(values);
            toast.success("Registration success!");
            reset();
            onSuccess();
        } catch (_error) {
            toast.error(
                "Failed to register. Email address may already be in use",
            );
        }
    };

    return (
        <div className={styles.formWrapper}>
            <div className={styles.content}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Registration</h2>
                    <p className={styles.subtitle}>
                        Thank you for your interest in our platform! In order to
                        register, we need some information. Please provide us
                        with the following information.
                    </p>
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
                            <div className={styles.passwordWrapper}>
                                <input
                                    className={styles.input}
                                    type={
                                        isPasswordVisible ? "text" : "password"
                                    }
                                    placeholder="Password"
                                    {...register("password")}
                                />
                                <button
                                    type="button"
                                    className={styles.eyeButton}
                                    onClick={() =>
                                        setIsPasswordVisible((prev) => !prev)
                                    }
                                    aria-label={
                                        isPasswordVisible
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                    aria-pressed={isPasswordVisible}
                                >
                                    {isPasswordVisible ? (
                                        <svg width="20" height="20">
                                            <use href="/sprite.svg#eye" />
                                        </svg>
                                    ) : (
                                        <svg
                                            width="20"
                                            height="20"
                                            aria-hidden="true"
                                        >
                                            <use href="/sprite.svg#eye-off" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                            {errors.password && (
                                <span className={styles.error}>
                                    {errors.password.message}
                                </span>
                            )}
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn-primary"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Wait..." : "Registration"}
                    </button>
                </form>
            </div>
            <button
                type="button"
                className={styles.switchLink}
                onClick={onSwitchToLogin}
            >
                Already registered? Log in
            </button>
        </div>
    );
}
