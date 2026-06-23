import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import OffersList from "@/components/ui/offers-list";
import { Separator } from "@/components/ui/separator";
import { getAuctionById } from "@/lib/api/auctionsService";
import Link from "next/link";
import CreateBidDialog from "../../../components/create-bid-dialog";

export default async function AuctionDetails({
  params,
}: PageProps<"/auctions/[id]">) {
  const { id } = await params;
  const auction = await getAuctionById(id);

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <div className="flex justify-between">
        <Button
          nativeButton={false}
          variant="ghost"
          className="w-fit"
          render={<Link href="/auctions" />}
        >
          ← Back to auctions
        </Button>
        <CreateBidDialog auctionId={id} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">{auction.title}</CardTitle>
          <CardDescription>Listed by {auction.seller}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <p className="text-sm leading-relaxed">{auction.description}</p>

          <Separator />

          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <div>
              <dt className="text-xs text-muted-foreground">Current price</dt>
              <dd className="text-lg font-semibold">
                {formatPrice(auction.currentPrice)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Starting price</dt>
              <dd className="text-lg font-semibold">
                {formatPrice(auction.startingPrice)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Ends</dt>
              <dd className="text-sm font-medium">
                {formatDate(auction.endDate)}
              </dd>
            </div>
          </dl>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Current bids</CardTitle>
          <CardDescription>
            {auction.offers.length === 0
              ? "No bids yet — be the first!"
              : `${auction.offers.length} bid${auction.offers.length === 1 ? "" : "s"} placed`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <OffersList offers={auction.offers} />
        </CardContent>
      </Card>
    </div>
  );
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}
