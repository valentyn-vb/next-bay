import { AuctionsResponse } from "@/types/auction";

const BASE_URL = process.env.DARKBAY_API_URL;

export async function getAuctions() {
  const res = await fetch(`${BASE_URL}/auctions`);
  return res.json() as Promise<AuctionsResponse>;
}

export async function getAuctionById(id: string) {
  try {
    const res = await fetch(`${BASE_URL}/auctions/${id}`);
  } catch (error) {
    console.log(error);
  }
}
