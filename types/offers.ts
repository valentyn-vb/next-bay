// types/offer.ts

export interface Offer {
  id: string;
  bidder: string;
  price: number;
  auctionId: string;
}

export interface OfferPayload {
  price: number;
}
