import Spinner from "@/components/ui/spinner";

export default function Loading() {
  return (
    <div className="portfolio-loading grid min-h-svh place-items-center text-ac">
      <Spinner label="Loading portfolio" />
    </div>
  );
}
