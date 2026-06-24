import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { logOut } from "@/lib/auth/logoutAction";
import { getLoggedInUserEmail } from "@/lib/auth/session";
import { cn } from "@/lib/utils/utils";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Next Bay",
  description: "Browse live auctions, place bids, and list your own items.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const userName = await getLoggedInUserEmail();

  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        inter.variable,
      )}
    >
      <body className="min-h-full flex flex-col">
        <header className="flex justify-between border-b border-border px-6 py-3">
          <Navigation />
          {userName ? (
            <div className="flex justify-between gap-4 items-center">
              <span>Welcome {userName}</span>
              <form action={logOut}>
                <Button type="submit">Log out</Button>
              </form>
            </div>
          ) : (
            <div className="flex gap-1">
              <Button nativeButton={false} render={<Link href={"/sign-up"} />}>
                Sign up
              </Button>
              <Button
                nativeButton={false}
                variant="outline"
                render={<Link href={"sign-in"} />}
              >
                Sign in
              </Button>
            </div>
          )}
        </header>
        <main className="p-4">{children}</main> <Toaster />
      </body>
    </html>
  );
}
