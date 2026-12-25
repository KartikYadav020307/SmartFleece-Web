import { Card, PageHeader, Skeleton } from "@/components/ui";

export default function ProductionLoading() {
  return (
    <div className="space-y-6" data-loading-skeleton="true">
      <PageHeader
        title="Production Floor"
        description="Loading active lots moving through the mill..."
        actions={<div className="btn-primary pointer-events-none opacity-60">📷 Scan & record stage</div>}
      />

      <div className="grid lg:grid-cols-2 gap-4">
        {/* Machine Utilization Skeleton */}
        <Card
          title="Machine Utilization"
          description="kg processed through registered machines, last 7 days"
        >
          <div className="space-y-3 pt-1">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center gap-3">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-5 w-20 rounded-full" />
                <div className="flex-1 h-2.5 bg-cream rounded-full overflow-hidden">
                  <Skeleton className="h-full w-1/2" />
                </div>
                <Skeleton className="h-3.5 w-24" />
              </div>
            ))}
          </div>
        </Card>

        {/* Batch Planning Suggestions Skeleton */}
        <Card
          title="Batch Planning Suggestions"
          description="Queued lots that could share a processing run (before Carding)"
        >
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <div key={i} className="border border-line rounded-lg p-3 bg-cream/50 space-y-2">
                <Skeleton className="h-4 w-48" />
                <Skeleton className="h-3 w-64" />
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-24 rounded-full" />
                  <Skeleton className="h-6 w-24 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Stage Table Skeletons */}
      {[1, 2].map((stage) => (
        <Card key={stage} title={`Processing Stage ${stage}`} padded={false}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="th">Lot</th>
                  <th className="th">Order</th>
                  <th className="th">Customer</th>
                  <th className="th">Fiber</th>
                  <th className="th">Current weight</th>
                  <th className="th">Time here</th>
                  <th className="th">Status</th>
                  <th className="th"></th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3].map((row) => (
                  <tr key={row} className="border-t border-line">
                    <td className="td"><Skeleton className="h-4 w-20" /></td>
                    <td className="td"><Skeleton className="h-4 w-16" /></td>
                    <td className="td"><Skeleton className="h-4 w-28" /></td>
                    <td className="td"><Skeleton className="h-4 w-20" /></td>
                    <td className="td"><Skeleton className="h-4 w-16" /></td>
                    <td className="td"><Skeleton className="h-4 w-16" /></td>
                    <td className="td"><Skeleton className="h-5 w-20 rounded-full" /></td>
                    <td className="td"><Skeleton className="h-8 w-24 rounded-lg" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      ))}
    </div>
  );
}
