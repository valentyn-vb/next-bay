"use server";

import { RegisterPayload } from "@/types/auth";
import { cookies } from "next/headers";
import { BASE_URL } from "../const";
import { getErrorMessage } from "../utils";

const JWT_KEY = "JWT";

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
  cookiesStore.set(JWT_KEY, jsonRes.access_token);
  return Promise<"Logged in successfully">;
}

export async function logOut() {
  const cookiesStore = await cookies();
  cookiesStore.delete(JWT_KEY);
}

interface LoginResponse {
  access_token: string;
}
