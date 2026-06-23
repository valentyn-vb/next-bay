import { Offer } from "@/types/offers";

export default function OffersList({ offers }: { offers: Offer[] }) {
  if (offers.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        No bids have been placed yet.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-border">
      {offers.map(({ bidder, id, price }) => (
        <li
          key={id}
          className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
        >
          <span className="text-sm font-medium">{bidder}</span>
          <span className="text-sm font-semibold tabular-nums">
            {formatPrice(price)}
          </span>
        </li>
      ))}
    </ul>
  );
}
//reuse
function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}
