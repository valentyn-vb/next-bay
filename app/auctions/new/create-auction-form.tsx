"use client";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { createAuction } from "@/lib/api/createAuctionAction";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

export default function CreateAuctionForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();

  const router = useRouter();

  async function onSubmit(data: FormValues) {
    try {
      const auction = await createAuction({
        ...data,
        endDate: data.endDate
          ? new Date(data.endDate).toISOString()
          : undefined,
      });
      router.push(`/auctions/${auction.id}`);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Something went wrong";
      toast.error(message);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-sm">
      <FieldGroup>
        <Field data-invalid={!!errors.title}>
          <FieldLabel htmlFor="title">Title</FieldLabel>
          <Input
            id="title"
            aria-invalid={!!errors.title}
            {...register("title", {
              required: "Title is required",
              maxLength: { value: 120, message: "Max 120 characters" },
            })}
          />
          <FieldError errors={[errors.title]} />
        </Field>

        <Field data-invalid={!!errors.description}>
          <FieldLabel htmlFor="description">Description</FieldLabel>
          <Input
            id="description"
            aria-invalid={!!errors.description}
            {...register("description", {
              required: "Description is required",
              maxLength: { value: 2000, message: "Max 2000 characters" },
            })}
          />
          <FieldError errors={[errors.description]} />
        </Field>

        <Field data-invalid={!!errors.startingPrice}>
          <FieldLabel htmlFor="startingPrice">Starting price</FieldLabel>
          <Input
            id="startingPrice"
            type="number"
            step="0.01"
            min={0}
            placeholder="100"
            aria-invalid={!!errors.startingPrice}
            {...register("startingPrice", {
              required: "Starting price is required",
              valueAsNumber: true,
              min: { value: 0, message: "Must be 0 or more" },
            })}
          />
          <FieldError errors={[errors.startingPrice]} />
        </Field>

        <Field data-invalid={!!errors.endDate}>
          <FieldLabel htmlFor="endDate">End date (optional)</FieldLabel>
          <Input
            id="endDate"
            type="datetime-local"
            aria-invalid={!!errors.endDate}
            {...register("endDate")}
          />
          <FieldError errors={[errors.endDate]} />
        </Field>

        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? "Creating..." : "Create auction"}
        </Button>
      </FieldGroup>
    </form>
  );
}

type FormValues = {
  title: string;
  description: string;
  startingPrice: number;
  endDate?: string;
};
