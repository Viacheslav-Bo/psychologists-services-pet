import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "react-toastify";
import { useAuth } from "../../hooks/useAuth";
import { loginSchema, type LoginFormValues } from "./schemas";
import styles from "./AuthForm.module.css";

interface LoginFormProps {
    onSuccess: () => void;
    onSwitchToRegister: () => void;
}

export default function LoginForm({ onSuccess, onSwitchToRegister }: LoginFormProps) {
    const { login } = useAuth();
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<LoginFormValues>({ resolver: yupResolver(loginSchema) });

    const onSubmit = async (values: LoginFormValues) => {
        try {
            await login(values);
            toast.success("You have successfully signed in!");
            reset();
            onSuccess();
        } catch (_error) {
            toast.error("Invalid email or password");
        }
    };

    return (
        <div className={styles.formWrapper}>
            <div className={styles.content}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Log in</h2>
                    <p className={styles.subtitle}>
                        Welcome back! Please enter your credentials to access
                        your account and continue your search for a
                        psychologist.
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
                        {isSubmitting ? "Wait..." : "Log in"}
                    </button>
                </form>
            </div>
            <button
                type="button"
                className={styles.switchLink}
                onClick={onSwitchToRegister}
            >
                Don't have an account? Register
            </button>
        </div>
    );
}
