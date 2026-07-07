import { useEffect, useState } from 'react';
import { onValue, ref, remove, set } from 'firebase/database';
import { db } from '../firebase/config';
import { useAuth } from './useAuth';

export function useFavorites() {
  const { user, isLoggedIn } = useAuth();
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  useEffect(() => {
    if (!isLoggedIn || !user) {
      setFavoriteIds([]);
      return undefined;
    }
    const favoritesRef = ref(db, `users/${user.uid}/favorites`);
    const unsubscribe = onValue(favoritesRef, (snapshot) => {
      const value = snapshot.val() as Record<string, boolean> | null;
      setFavoriteIds(value ? Object.keys(value) : []);
    });
    return unsubscribe;
  }, [isLoggedIn, user]);

  const isFavorite = (psychologistId: string) => favoriteIds.includes(psychologistId);

  const toggleFavorite = async (psychologistId: string) => {
    if (!isLoggedIn || !user) return;
    const favoriteRef = ref(db, `users/${user.uid}/favorites/${psychologistId}`);
    if (isFavorite(psychologistId)) {
      await remove(favoriteRef);
    } else {
      await set(favoriteRef, true);
    }
  };

  return { favoriteIds, isFavorite, toggleFavorite };
}
