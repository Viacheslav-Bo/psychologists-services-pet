import type { User } from "firebase/auth";

export interface RegisterPayload {
    name: string;
    email: string;
    password: string;
}

export interface LoginPayload {
    email: string;
    password: string;
}

export interface AuthContextValue {
    user: User | null;
    isReady: boolean;
    isLoggedIn: boolean;
    register: (payload: RegisterPayload) => Promise<User>;
    login: (payload: LoginPayload) => Promise<User>;
    logout: () => Promise<void>;
}
