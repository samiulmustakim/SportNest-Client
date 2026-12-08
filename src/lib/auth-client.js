"use client";

import { createAuthClient } from "better-auth/react";

const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8000";

export const authClient = createAuthClient({
  baseURL: serverUrl,
  basePath: "/api/auth",
  fetchOptions: {
    credentials: "include",
  },
});