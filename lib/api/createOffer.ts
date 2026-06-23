"use server";

import { OfferPayload } from "@/types/offers";
import { revalidatePath } from "next/cache";
import { fetchAPI } from "../utils/fetchApi";

export async function createOffer(auctionId: string, payload: OfferPayload) {
  const res = await fetchAPI(`/auctions/${auctionId}/offers`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.message);
  }
  revalidatePath(`/auctions/${auctionId}`);
}
