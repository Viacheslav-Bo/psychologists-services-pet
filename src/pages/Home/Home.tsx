import { Link } from "react-router-dom";
import styles from "./Home.module.css";

export default function Home() {
    return (
        <section className={styles.hero}>
            <div className={`container ${styles.inner}`}>
                <div className={styles.text}>
                    <h1 className={styles.title}>
                        The road to the
                        <span className={styles.highlight}> depths</span> of the
                        human soul
                    </h1>
                    <p className={styles.slogan}>
                        We help you to reveal your potential, overcome
                        challenges and find a guide in your own life with the
                        help of our experienced psychologists.
                    </p>
                    <Link
                        to="/psychologists"
                        className={`btn-primary ${styles.cta}`}
                    >
                        Get started
                        <svg className={styles.icon} width="14" height="16">
                            <use href="/sprite.svg#arrow-up-right" />
                        </svg>
                    </Link>
                </div>

                <div className={styles.art}>
                    <div className={styles.circleDecor} aria-hidden="true" />

                    <div className={styles.photoFrame}>
                        <img
                            className={styles.photo}
                            src="/psyco.jpg"
                            alt="psychologists"
                        />

                        <span
                            className={`${styles.badge} ${styles.badgeQuestion}`}
                            aria-hidden="true"
                        >
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 18 18"
                                fill="none"
                            >
                                <path
                                    d="M6.5 6.8c0-1.4 1.1-2.3 2.5-2.3s2.3.8 2.3 2c0 1.5-2.3 1.8-2.3 3.4"
                                    stroke="white"
                                    strokeWidth="1.6"
                                    strokeLinecap="round"
                                />
                                <circle cx="9" cy="13" r="0.9" fill="white" />
                            </svg>
                        </span>

                        <span
                            className={`${styles.badge} ${styles.badgePerson}`}
                            aria-hidden="true"
                        >
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 18 18"
                                fill="none"
                            >
                                <circle
                                    cx="9"
                                    cy="6.5"
                                    r="2.5"
                                    stroke="white"
                                    strokeWidth="1.6"
                                />
                                <path
                                    d="M4 15c0-3 2.3-5 5-5s5 2 5 5"
                                    stroke="white"
                                    strokeWidth="1.6"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </span>

                        <div className={styles.statsCard}>
                            <span className={styles.statsIcon}>
                                <svg
                                    width="30"
                                    height="30"
                                    viewBox="0 0 18 18"
                                    fill="none"
                                >
                                    <path
                                        d="M4 9.5l3 3 7-7"
                                        stroke="var(--color-primary)"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </span>
                            <div>
                                <p className={styles.statsLabel}>
                                    Experienced psychologists
                                </p>
                                <p className={styles.statsValue}>15,000</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
