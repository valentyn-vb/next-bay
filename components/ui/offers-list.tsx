import { Offer } from "@/types/offers";

export default function OffersList({ offers }: { offers: Offer[] }) {
  return (
    <ul>
      {offers.map(({ bidder, id, price }) => (
        <li key={id}>
          <h3>{bidder}</h3>
          <p>{price}</p>
        </li>
      ))}
    </ul>
  );
}
