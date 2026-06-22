import { Auction, AuctionsResponse } from "@/types/auction";

const BASE_URL = process.env.DARKBAY_API_URL;

interface ApiError {
  message: string | string[];
  error?: string;
  statusCode: number;
}

async function getErrorMessage(res: Response, fallback: string) {
  try {
    const body = (await res.json()) as Partial<ApiError>;
    if (body?.message) {
      return Array.isArray(body.message)
        ? body.message.join(", ")
        : body.message;
    }
  } catch {
    // body wasn't JSON; fall through to the generic message
  }
  return fallback;
}

export async function getAuctions() {
  const res = await fetch(`${BASE_URL}/auctions`);
  if (!res.ok) {
    throw new Error(await getErrorMessage(res, `Failed to load auctions`));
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
