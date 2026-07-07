import { Link } from "react-router-dom";
import styles from "./NotFound.module.css";

export default function NotFound() {
    return (
        <section className={styles.wrapper}>
            <h1 className={styles.title}>404</h1>
            <p className={styles.text}>This page does not exist.</p>
            <Link to="/" className="btn-primary">
                To the main page
            </Link>
        </section>
    );
}
