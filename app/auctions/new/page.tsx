import CreateAuctionForm from "./create-auction-form";

export default function NewAuctionPage() {
  return (
    <div className="mx-auto max-w-sm">
      <h1 className="mb-6 text-2xl font-semibold">Create a new auction</h1>
      <CreateAuctionForm />
    </div>
  );
}
