import { RegisterPayload } from "@/types/auth";
import { BASE_URL } from "../const";
import { getErrorMessage } from "../utils";

export async function registerUser(payload: RegisterPayload) {
  console.log("🚀 ~ registerUser ~ BASE_URL:", BASE_URL);
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(await getErrorMessage(res, "Unable to register this user"));
  }

  return res.json();
}
