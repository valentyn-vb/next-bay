import { Auction, AuctionsResponse } from "@/types/auction";
import { BASE_URL } from "../const";

export async function getAuctions() {
  const res = await fetch(`${BASE_URL}/auctions`);
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message);
  }
  return data as AuctionsResponse;
}

export async function getAuctionById(id: string) {
  const res = await fetch(`${BASE_URL}/auctions/${id}`);
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message);
  }
  return data as Auction;
}
