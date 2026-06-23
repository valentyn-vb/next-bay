"use server";

import { RegisterPayload } from "@/types/auth";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { BASE_URL, JWT_KEY, USER_KEY } from "../const";

export async function logIn(payload: RegisterPayload): Promise<void> {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message);
  }

  const cookiesStore = await cookies();
  const { access_token } = data as LoginResponse;
  cookiesStore.set(JWT_KEY, access_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
  cookiesStore.set(USER_KEY, payload.username, {
    httpOnly: false,
    sameSite: "lax",
    path: "/",
  });

  redirect("/auctions");
}

export interface LoginResponse {
  access_token: string;
}
