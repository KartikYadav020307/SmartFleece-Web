import { Card, PageHeader, Skeleton } from "@/components/ui";

export default function LotsLoading() {
  return (
    <div className="space-y-6" data-loading-skeleton="true">
      <PageHeader
        title="Fiber Lots"
        description="Every individually QR-tagged bag, batch and finished product."
        actions={<div className="btn-primary pointer-events-none opacity-60">📷 Scan a lot</div>}
      />

      <Card padded={false}>
        {/* Filter bar skeleton */}
        <div className="p-3 border-b border-line flex flex-wrap gap-2 items-center">
          <div className="flex-1 min-w-56">
            <Skeleton className="h-10 w-full rounded-xl" />
          </div>
          <div className="flex gap-1 flex-wrap">
            <Skeleton className="h-9 w-12 rounded-lg" />
            <Skeleton className="h-9 w-20 rounded-lg" />
            <Skeleton className="h-9 w-24 rounded-lg" />
            <Skeleton className="h-9 w-20 rounded-lg" />
            <Skeleton className="h-9 w-18 rounded-lg" />
          </div>
        </div>

        {/* Lots Table Skeleton */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="th">Lot</th>
                <th className="th">Order</th>
                <th className="th">Customer</th>
                <th className="th">Fiber</th>
                <th className="th">Intake → Current</th>
                <th className="th">Stage</th>
                <th className="th">Status</th>
                <th className="th">Updated</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5, 6, 7].map((row) => (
                <tr key={row} className="border-t border-line">
                  <td className="td"><Skeleton className="h-4 w-20" /></td>
                  <td className="td"><Skeleton className="h-4 w-16" /></td>
                  <td className="td"><Skeleton className="h-4 w-28" /></td>
                  <td className="td"><Skeleton className="h-4 w-24" /></td>
                  <td className="td"><Skeleton className="h-4 w-28" /></td>
                  <td className="td"><Skeleton className="h-4 w-20" /></td>
                  <td className="td"><Skeleton className="h-5 w-20 rounded-full" /></td>
                  <td className="td"><Skeleton className="h-4 w-16" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
