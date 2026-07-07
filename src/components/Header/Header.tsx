import { useEffect, useRef, useState, type MouseEvent } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import Modal from "../Modal/Modal";
import LoginForm from "../AuthForm/LoginForm";
import RegisterForm from "../AuthForm/RegisterForm";
import styles from "./Header.module.css";

type AuthView = "login" | "register" | null;

interface NavLinkActiveState {
    isActive: boolean;
}

export default function Header() {
    const { user, isLoggedIn, logout } = useAuth();
    const [authView, setAuthView] = useState<AuthView>(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuPanelRef = useRef<HTMLDivElement | null>(null);

    const closeAuth = () => setAuthView(null);
    const closeMenu = () => setIsMenuOpen(false);

    const navClass = ({ isActive }: NavLinkActiveState) =>
        isActive ? `${styles.link} ${styles.active}` : styles.link;

    const mobileNavClass = ({ isActive }: NavLinkActiveState) =>
        isActive
            ? `${styles.mobileLink} ${styles.mobileLinkActive}`
            : styles.mobileLink;

    useEffect(() => {
        if (!isMenuOpen) return undefined;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setIsMenuOpen(false);
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [isMenuOpen]);

    const handleMenuBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
        if (event.target === event.currentTarget) closeMenu();
    };

    return (
        <header className={styles.header}>
            <div className={`container ${styles.inner}`}>
                <NavLink to="/" className={styles.logo}>
                    <span className={styles.logoServ}>psychologists.</span>
                    services
                </NavLink>

                <nav className={styles.nav}>
                    <NavLink to="/" className={navClass} end>
                        Home
                    </NavLink>
                    <NavLink to="/psychologists" className={navClass}>
                        Psychologists
                    </NavLink>
                    {isLoggedIn && (
                        <NavLink to="/favorites" className={navClass}>
                            Favorites
                        </NavLink>
                    )}
                </nav>

                <div className={styles.authArea}>
                    {isLoggedIn && user ? (
                        <>
                            <div className={styles.userInfo}>
                                <span className={styles.avatarBadge}>
                                    <svg
                                        width="16"
                                        height="16"
                                        aria-hidden="true"
                                    >
                                        <use href="/sprite.svg#avtr" />
                                    </svg>
                                </span>
                                <span className={styles.userName}>
                                    {user.displayName || user.email}
                                </span>
                            </div>
                            <button
                                type="button"
                                className={styles.logoutButton}
                                onClick={logout}
                            >
                                Log out
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                                type="button"
                                className={styles.loginButton}
                                onClick={() => setAuthView("login")}
                            >
                                Log in
                            </button>
                            <button
                                type="button"
                                className="btn-primary"
                                onClick={() => setAuthView("register")}
                            >
                                Registration
                            </button>
                        </>
                    )}
                </div>

                <button
                    type="button"
                    className={styles.burgerButton}
                    onClick={() => setIsMenuOpen(true)}
                    aria-label="Open menu"
                    aria-haspopup="true"
                    aria-expanded={isMenuOpen}
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path
                            d="M4 7h16M4 12h16M4 17h16"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                    </svg>
                </button>
            </div>

            {isMenuOpen && (
                <div
                    className={styles.menuBackdrop}
                    onClick={handleMenuBackdropClick}
                >
                    <div className={styles.menuPanel} ref={menuPanelRef}>
                        <div className={styles.menuHeader}>
                            <NavLink
                                to="/"
                                className={styles.logo}
                                onClick={closeMenu}
                            >
                                <span className={styles.logoServ}>
                                    psychologists.
                                </span>
                                services
                            </NavLink>
                            <button
                                type="button"
                                className={styles.menuCloseButton}
                                onClick={closeMenu}
                                aria-label="Close menu"
                            >
                                <svg
                                    width="20"
                                    height="20"
                                    viewBox="0 0 20 20"
                                    fill="none"
                                >
                                    <path
                                        d="M2 2l16 16M18 2L2 18"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </button>
                        </div>

                        <nav className={styles.mobileNav}>
                            <NavLink
                                to="/"
                                className={mobileNavClass}
                                end
                                onClick={closeMenu}
                            >
                                Home
                            </NavLink>
                            <NavLink
                                to="/psychologists"
                                className={mobileNavClass}
                                onClick={closeMenu}
                            >
                                Psychologists
                            </NavLink>
                            {isLoggedIn && (
                                <NavLink
                                    to="/favorites"
                                    className={mobileNavClass}
                                    onClick={closeMenu}
                                >
                                    Favorites
                                </NavLink>
                            )}
                        </nav>

                        <div className={styles.mobileAuth}>
                            {isLoggedIn && user ? (
                                <>
                                    <div className={styles.userInfo}>
                                        <span className={styles.avatarBadge}>
                                            <svg width="16" height="16">
                                                <use href="/sprite.svg#avtr" />
                                            </svg>
                                        </span>

                                        <span className={styles.userNameMobile}>
                                            {user.displayName || user.email}
                                        </span>
                                    </div>

                                    <button
                                        type="button"
                                        className={styles.logoutButton}
                                        onClick={() => {
                                            logout();
                                            closeMenu();
                                        }}
                                    >
                                        Log out
                                    </button>
                                </>
                            ) : (
                                <>
                                    <button
                                        type="button"
                                        className={styles.loginButton}
                                        onClick={() => {
                                            closeMenu();
                                            setAuthView("login");
                                        }}
                                    >
                                        Log in
                                    </button>

                                    <button
                                        type="button"
                                        className="btn-primary"
                                        onClick={() => {
                                            closeMenu();
                                            setAuthView("register");
                                        }}
                                    >
                                        Registration
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}

            <Modal isOpen={authView === "login"} onClose={closeAuth}>
                <LoginForm
                    onSuccess={closeAuth}
                    onSwitchToRegister={() => setAuthView("register")}
                />
            </Modal>
            <Modal isOpen={authView === "register"} onClose={closeAuth}>
                <RegisterForm
                    onSuccess={closeAuth}
                    onSwitchToLogin={() => setAuthView("login")}
                />
            </Modal>
        </header>
    );
}
