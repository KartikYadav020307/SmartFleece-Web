import { Card, PageHeader, Skeleton } from "@/components/ui";

export default function ScanLoading() {
  return (
    <div className="space-y-6" data-loading-skeleton="true">
      <PageHeader
        title="Scan QR"
        description="Scan a bag's QR label to confirm the lot and record its next stage — a few taps and back to work."
      />

      <Card>
        <div className="max-w-md mx-auto space-y-4 py-4">
          <div className="aspect-video w-full rounded-2xl bg-cream/70 flex flex-col items-center justify-center p-6 border border-line text-center">
            <Skeleton className="h-12 w-12 rounded-full mb-3" />
            <Skeleton className="h-4 w-48 mb-2" />
            <Skeleton className="h-3 w-36" />
          </div>

          <div className="space-y-3 pt-2">
            <div className="space-y-1.5">
              <Skeleton className="h-3 w-28" />
              <Skeleton className="h-11 w-full rounded-xl" />
            </div>
            <Skeleton className="h-11 w-full rounded-xl" />
          </div>
        </div>
      </Card>
    </div>
  );
}
