import { cookies } from "next/headers";
import { JWT_KEY } from "../const";

export async function fetchAPI(url: string, options: RequestInit) {
  const cookiesStore = await cookies();
  const token = cookiesStore.get(JWT_KEY);
  if (token) {
    options.headers = {
      Authorization: `Bearer ${token}`,
    };
  }
  fetch(url, options);
}
