"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { UserService } from "@/services/userService";
import { useSessionStore } from "@/store/useSessionStore";

// Loads the mocked logged-in user (Martin Alvarez) once on app start and
// hydrates the global session store used across the app.
export function SessionBootstrap() {
  const setCurrentUser = useSessionStore((state) => state.setCurrentUser);
  const { data } = useQuery({
    queryKey: ["session", "currentUser"],
    queryFn: () => UserService.getCurrentUser(),
  });

  useEffect(() => {
    if (data) setCurrentUser(data);
  }, [data, setCurrentUser]);

  return null;
}
