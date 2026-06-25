import { Offer } from "./offers";

export interface Auction {
  id: string;
  title: string;
  description: string;
  startingPrice: number;
  currentPrice: number;
  endDate: Date;
  seller: string;
  offers: Offer[];
}

export interface AuctionsMeta {
  totalItems: number;
  itemCount: number;
  itemsPerPage: number;
  totalPages: number;
  currentPage: number;
}

export interface AuctionsResponse {
  data: Auction[];
  meta: AuctionsMeta;
}

export interface CreateAuctionPayload {
  title: string;
  description: string;
  startingPrice: number;
  endDate?: string;
}

export type AuctionSearchParams = {
  page?: string;
  limit?: string;
};

export type AuctionQuery = {
  page: number;
  limit: number;
  status?: string;
  minPrice?: number;
  maxPrice?: number;
};
