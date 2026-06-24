import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getLoggedInUserEmail } from "@/lib/auth/session";
import Link from "next/link";

export default async function Home() {
  const userName = await getLoggedInUserEmail();

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-10 py-8">
      <section className="flex flex-col gap-4 text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Buy and sell through live auctions
        </h1>
        <p className="mx-auto max-w-xl text-muted-foreground">
          List items, place bids, and track the highest offer in real time.
          {userName
            ? ` Welcome back, ${userName}.`
            : " Sign in to start bidding or create your own auction."}
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Button nativeButton={false} render={<Link href="/auctions" />}>
            Browse auctions
          </Button>
          {userName ? (
            <Button
              nativeButton={false}
              variant="outline"
              render={<Link href="/auctions/new" />}
            >
              Create auction
            </Button>
          ) : (
            <Button
              nativeButton={false}
              variant="outline"
              render={<Link href="/sign-in" />}
            >
              Sign in to bid
            </Button>
          )}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Browse</CardTitle>
            <CardDescription>Explore open auctions</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            See current prices, descriptions, and how many bids each item has
            received.
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Bid</CardTitle>
            <CardDescription>Place competitive offers</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Submit a bid higher than the current price and watch the list update
            after each offer.
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sell</CardTitle>
            <CardDescription>List your own items</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Create an auction with a title, description, starting price, and
            optional end date.
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
