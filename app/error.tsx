"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div>
      Error ... <p>{error.message}</p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
