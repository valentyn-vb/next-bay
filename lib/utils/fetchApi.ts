import { cookies } from "next/headers";
import { BASE_URL, JWT_KEY } from "../const";

export async function fetchAPI(path: string, options: RequestInit = {}) {
  const cookiesStore = await cookies();
  const token = cookiesStore.get(JWT_KEY)?.value;

  return fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      ...options.headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
}
