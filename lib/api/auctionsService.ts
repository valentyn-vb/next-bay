import { Auction, AuctionsResponse } from "@/types/auction";
import { BASE_URL } from "../const";
import { getErrorMessage } from "../utils/utils";

export async function getAuctions() {
  const res = await fetch(`${BASE_URL}/auctions`);
  if (!res.ok) {
    throw new Error(`Failed to load auctions`);
  }
  return res.json() as Promise<AuctionsResponse>;
}

export async function getAuctionById(id: string) {
  const res = await fetch(`${BASE_URL}/auctions/${id}`);
  if (!res.ok) {
    throw new Error(
      await getErrorMessage(res, `Failed to load auction "${id}"`),
    );
  }
  return res.json() as Promise<Auction>;
}
