"use server";

import { RegisterPayload } from "@/types/auth";
import { cookies } from "next/headers";
import { BASE_URL, JWT_KEY, USER_KEY } from "../const";
import { getErrorMessage } from "../utils/utils";

export async function logIn(payload: RegisterPayload) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(await getErrorMessage(res, "Unable to sign in this user"));
  }
  const cookiesStore = await cookies();
  const jsonRes = (await res.json()) as LoginResponse;
  cookiesStore.set(JWT_KEY, jsonRes.access_token, {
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
  return "Logged in successfully";
}

export interface LoginResponse {
  access_token: string;
}
