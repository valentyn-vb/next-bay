import { cookies } from "next/headers";
import { JWT_KEY, USER_KEY } from "../const";

export async function getLoggedInUserEmail(): Promise<string | null> {
  const cookiesStore = await cookies();
  if (!cookiesStore.has(JWT_KEY)) return null;
  return cookiesStore.get(USER_KEY)?.value ?? null;
}
