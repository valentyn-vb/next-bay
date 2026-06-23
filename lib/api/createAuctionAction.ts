"use server";

import { Auction, CreateAuctionPayload } from "@/types/auction";
import { fetchAPI } from "../utils/fetchApi";
import { getErrorMessage } from "../utils/utils";

export async function createAuction(payload: CreateAuctionPayload) {
  const res = await fetchAPI("/auctions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(await getErrorMessage(res, "Unable to create auction"));
  }

  return res.json() as Promise<Auction>;
}
