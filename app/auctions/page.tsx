import PaginationBar from "@/components/pagination-bar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getAuctions } from "@/lib/api/auctionsService";
import { getLoggedInUserEmail } from "@/lib/auth/session";
import { AuctionSearchParams } from "@/types/auction";
import Link from "next/link";

export default async function AuctionsOverview({
  searchParams,
}: {
  searchParams: Promise<AuctionSearchParams>;
}) {
  const params = await searchParams;
  const { data, meta } = await getAuctions(params);
  const isLoggedIn = await getLoggedInUserEmail();

  return (
    <>
      <div className="mb-6 text-right">
        {isLoggedIn ? (
          <Button nativeButton={false} render={<Link href={`auctions/new`} />}>
            Create your own auction
          </Button>
        ) : (
          <Button disabled>Log in to create an auction</Button>
        )}
      </div>
      {!data.length ? (
        <p className="text-center text-sm text-muted-foreground">
          No auctions yet.
          {isLoggedIn
            ? " Create one to get started."
            : " Sign in to create the first one."}
        </p>
      ) : (
        <>
          <PaginationBar meta={meta} />
          <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.map(({ id, title, description }) => (
              <Card key={id}>
                <CardHeader>
                  <CardTitle>{title}</CardTitle>
                </CardHeader>
                <CardContent>{description}</CardContent>
                <CardAction>
                  <Button
                    nativeButton={false}
                    render={<Link href={`auctions/${id}`}></Link>}
                  >
                    Go to details
                  </Button>
                </CardAction>
              </Card>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
