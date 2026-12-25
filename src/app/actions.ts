"use server";

import { searchUsers } from "@/lib/github/rest";

export type SearchSuggestion = {
  login: string;
  avatar_url: string;
};

export async function searchUsersAction(query: string): Promise<SearchSuggestion[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];
  try {
    const result = await searchUsers(trimmed, 6);
    return result.items.map((u) => ({ login: u.login, avatar_url: u.avatar_url }));
  } catch {
    return [];
  }
}
