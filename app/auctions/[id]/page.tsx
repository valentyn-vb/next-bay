import { getAuctionById } from "@/lib/api/auctionsService";
import OffersList from "../../../components/ui/offers-list";

export default async function AuctionDetails({
  params,
}: PageProps<"/auctions/[id]">) {
  const { id } = await params;
  const { title, description, offers } = await getAuctionById(id);
  return (
    <>
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      Current bids
      {!!offers.length && <OffersList offers={offers} />}
    </>
  );
}
