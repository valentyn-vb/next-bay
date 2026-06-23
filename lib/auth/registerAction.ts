"use server";

import { RegisterPayload } from "@/types/auth";
import { BASE_URL } from "../const";

export async function registerUser(payload: RegisterPayload): Promise<void> {
  const res = await fetch(`${BASE_URL}/auth/register`, {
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
}
