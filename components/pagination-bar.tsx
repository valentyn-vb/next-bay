"use client";

import { Field, FieldLabel } from "@/components/ui/field";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AuctionsMeta } from "@/types/auction";
import { useRouter } from "next/navigation";

const PAGE_SIZES = [10, 20, 30, 50, 100];

function auctionsUrl(page: number, limit: number) {
  return `/auctions?page=${page}&limit=${limit}`;
}

export default function PaginationBar({ meta }: { meta: AuctionsMeta }) {
  const router = useRouter();
  const { totalPages, itemsPerPage, currentPage } = meta;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-between gap-4">
      <Field orientation="horizontal" className="w-fit">
        <FieldLabel htmlFor="select-rows-per-page">Page size</FieldLabel>
        <Select
          value={String(itemsPerPage)}
          onValueChange={(limit) => router.push(auctionsUrl(1, Number(limit)))}
        >
          <SelectTrigger className="w-20" id="select-rows-per-page">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="start">
            <SelectGroup>
              {PAGE_SIZES.map((size) => (
                <SelectItem key={size} value={String(size)}>
                  {size}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>

      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href={
                currentPage > 1
                  ? auctionsUrl(currentPage - 1, itemsPerPage)
                  : "#"
              }
              className={
                currentPage <= 1 ? "pointer-events-none opacity-50" : undefined
              }
            />
          </PaginationItem>
          {pages.map((p) => (
            <PaginationItem key={p}>
              <PaginationLink
                href={auctionsUrl(p, itemsPerPage)}
                isActive={p === currentPage}
              >
                {p}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationNext
              href={
                currentPage < totalPages
                  ? auctionsUrl(currentPage + 1, itemsPerPage)
                  : "#"
              }
              className={
                currentPage >= totalPages
                  ? "pointer-events-none opacity-50"
                  : undefined
              }
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
