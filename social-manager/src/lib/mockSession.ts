import { USERS } from "@/data/mockData";
import type { User } from "@/types";

const KEY = "sm_uid";

export function setMockUser(userId: string): void {
  if (typeof window !== "undefined") localStorage.setItem(KEY, userId);
}

export function getMockUser(): User {
  if (typeof window === "undefined") return USERS[1]; // SSR default: Sofía CM
  const id = localStorage.getItem(KEY);
  return USERS.find(u => u.id === id) ?? USERS[1];
}

export function clearMockUser(): void {
  if (typeof window !== "undefined") localStorage.removeItem(KEY);
}

export function findUserByEmail(email: string): User | undefined {
  return USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
}
