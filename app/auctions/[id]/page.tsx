import { getAuctionById } from "@/lib/api/auctionsService";

export default async function AuctionDetails({
  params,
}: PageProps<"/auctions/[id]">) {
  const { id } = await params;
  const res = await getAuctionById(id);
  console.log("🚀 ~ AuctionDetails ~ res:", res);
  return (
    <div>
      <h1>Title: </h1>
    </div>
  );
}
