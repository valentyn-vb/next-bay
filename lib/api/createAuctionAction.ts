"use server";

import { Auction, CreateAuctionPayload } from "@/types/auction";
import { redirect } from "next/navigation";
import { fetchAPI } from "../utils/fetchApi";

export async function createAuction(
  payload: CreateAuctionPayload,
): Promise<Auction> {
  const res = await fetchAPI("/auctions", {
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

  redirect("/auctions");
}
