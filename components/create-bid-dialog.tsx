"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { createOffer } from "@/lib/api/createOffer";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

export default function CreateBidDialog({ auctionId }: { auctionId: string }) {
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();

  async function onSubmit({ price }: FormValues) {
    try {
      await createOffer(auctionId, { price });
      toast.success("Bid placed");
      setOpen(false);
    } catch (error) {
      toast.error((error as Error).message);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button>Add a bid</Button>} />
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Add a bid</DialogTitle>
            <DialogDescription>
              Your bid should be higher than the current price.
            </DialogDescription>
          </DialogHeader>

          <Field className="py-4" data-invalid={!!errors.price}>
            <FieldLabel htmlFor="price">Your bid</FieldLabel>
            <Input
              id="price"
              type="number"
              step="0.01"
              min={0}
              aria-invalid={!!errors.price}
              {...register("price", {
                required: "Bid is required",
                valueAsNumber: true,
                min: { value: 0.01, message: "Must be greater than 0" },
              })}
            />
            <FieldError errors={[errors.price]} />
          </Field>

          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save bid"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

type FormValues = {
  price: number;
};
