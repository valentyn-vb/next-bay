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
import Link from "next/link";

export default async function AuctionsOverview() {
  const { data, meta } = await getAuctions();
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
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
        <li></li>
      </ul>
    </>
  );
}
