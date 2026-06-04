import type { User, CategoryRef } from "@/types";

export function sortBySharedCategories(users: User[], targetCategories: CategoryRef[]): User[] {
  const targetIds = new Set(targetCategories.map(c => c.id));
  return [...users].sort((a, b) => {
    const aShared = a.categories.filter(c => targetIds.has(c.id)).length;
    const bShared = b.categories.filter(c => targetIds.has(c.id)).length;
    return bShared - aShared;
  });
}

export function countSharedCategories(user: User, targetCategories: CategoryRef[]): number {
  const targetIds = new Set(targetCategories.map(c => c.id));
  return user.categories.filter(c => targetIds.has(c.id)).length;
}
