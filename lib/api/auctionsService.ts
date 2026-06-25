import { Auction, AuctionsResponse } from "@/types/auction";
import { BASE_URL } from "../const";

export async function getAuctions(params?: {
  page?: string;
  limit?: string;
}) {
  const search = new URLSearchParams();
  if (params?.page) search.set("page", params.page);
  if (params?.limit) search.set("limit", params.limit);

  const query = search.toString();
  const res = await fetch(`${BASE_URL}/auctions${query ? `?${query}` : ""}`);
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
