import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardTitle } from "@/components/ui/card";
import { getAuctions } from "@/lib/api/auctionsService";
import Link from "next/link";

export default async function AuctionsOverview() {
  const { data, meta } = await getAuctions();

  return (
    <div>
      <ul>
        {data.map(({ id, title, description }) => (
          <Card key={id}>
            <CardTitle>{title}</CardTitle>;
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
    </div>
  );
}
