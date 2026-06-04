"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { getMockUser } from "@/lib/mockSession";
import { USERS } from "@/data/mockData";
import type { User } from "@/types";

const UserContext = createContext<User>(USERS[1]);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(USERS[1]);

  useEffect(() => {
    setUser(getMockUser());
  }, []);

  return (
    <UserContext.Provider value={user}>
      {children}
    </UserContext.Provider>
  );
}

export const useCurrentUser = () => useContext(UserContext);
