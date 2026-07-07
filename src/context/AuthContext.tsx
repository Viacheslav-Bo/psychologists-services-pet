import { createContext, useEffect, useState, type ReactNode } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import { auth } from '../firebase/config';
import type { AuthContextValue, LoginPayload, RegisterPayload } from '../types/auth';

export const AuthContext = createContext<AuthContextValue | null>(null);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsReady(true);
    });
    return unsubscribe;
  }, []);

  const register = async ({ name, email, password }: RegisterPayload): Promise<User> => {
    const { user: createdUser } = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(createdUser, { displayName: name });
    setUser({ ...createdUser, displayName: name });
    return createdUser;
  };

  const login = async ({ email, password }: LoginPayload): Promise<User> => {
    const { user: loggedInUser } = await signInWithEmailAndPassword(auth, email, password);
    setUser(loggedInUser);
    return loggedInUser;
  };

  const logout = () => signOut(auth);

  const value: AuthContextValue = {
    user,
    isReady,
    isLoggedIn: Boolean(user),
    register,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
