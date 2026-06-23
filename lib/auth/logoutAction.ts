"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { JWT_KEY } from "../const";

export async function logOut() {
  const cookiesStore = await cookies();
  cookiesStore.delete(JWT_KEY);
  redirect("/");
}
