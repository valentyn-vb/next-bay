import { getAuctions } from "@/lib/api/auctionsService";

export default async function AuctionsOverview() {
  const auctions = await getAuctions();
  return (
    <div>
      <ul>
        <li></li>
      </ul>
    </div>
  );
}
