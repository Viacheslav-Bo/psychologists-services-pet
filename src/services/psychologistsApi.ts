import { get, ref } from "firebase/database";
import { db } from "../firebase/config";
import type { Psychologist } from "../types/psychologist";

export async function fetchAllPsychologists(): Promise<Psychologist[]> {
    const snapshot = await get(ref(db, "psychologists"));
    if (!snapshot.exists()) return [];
    const data = snapshot.val() as Record<string, Omit<Psychologist, "id">>;
    return Object.entries(data).map(([id, value]) => ({ id, ...value }));
}
