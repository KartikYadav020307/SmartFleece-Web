import { Card, PageHeader, Skeleton } from "@/components/ui";

export default function DashboardLoading() {
  return (
    <div className="space-y-6" data-loading-skeleton="true">
      <PageHeader
        title="Dashboard"
        description="Live view of production, straight from the mill floor."
        actions={
          <>
            <div className="btn-secondary pointer-events-none opacity-60">📷 Scan</div>
            <div className="btn-primary pointer-events-none opacity-60">+ New Order</div>
          </>
        }
      />

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Active Orders", hint: "received or in production" },
          { label: "Lots in Production", hint: "pending, active or on hold" },
          { label: "Completed Orders", hint: "finished this month" },
          { label: "Needs Attention", hint: "quality flags & stalled lots" },
        ].map((item, idx) => (
          <div key={idx} className="card p-4 sm:p-5 space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted">{item.label}</span>
            <Skeleton className="h-8 w-16" />
            <span className="text-xs text-muted block">{item.hint}</span>
          </div>
        ))}
      </div>

      {/* Status Dist & Needs Attention Grid */}
      <div className="grid lg:grid-cols-3 gap-4">
        <Card title="Order Status Distribution" className="lg:col-span-1">
          <div className="space-y-3 pt-1">
            {["received", "in production", "ready for pickup", "completed", "cancelled"].map((status) => (
              <div key={status} className="flex items-center gap-2">
                <span className="text-xs text-muted w-36 capitalize">{status}</span>
                <div className="flex-1 h-2.5 bg-cream rounded-full overflow-hidden">
                  <Skeleton className="h-full w-2/3" />
                </div>
                <Skeleton className="h-3.5 w-6" />
              </div>
            ))}
          </div>
        </Card>

        <Card title="Lots Needing Attention" className="lg:col-span-2">
          <ul className="divide-y divide-line">
            {[1, 2, 3].map((i) => (
              <li key={i} className="flex items-center gap-3 py-2.5">
                <Skeleton className="h-5 w-12 rounded-full" />
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 flex-1" />
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Kanban Loading Shell */}
      <Card
        title="Production Kanban"
        description="Lots by current stage"
        padded={false}
      >
        <div className="flex gap-3 overflow-x-auto p-4">
          {[1, 2, 3, 4, 5, 6].map((col) => (
            <div key={col} className="w-60 shrink-0">
              <div className="flex items-center justify-between mb-2 px-1">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-3 w-4" />
              </div>
              <div className="space-y-2 min-h-24 rounded-lg bg-cream/60 border border-line/60 p-2">
                <div className="bg-white border border-line rounded-lg p-2.5 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-3.5 w-16" />
                    <Skeleton className="h-3.5 w-4" />
                  </div>
                  <Skeleton className="h-3 w-28" />
                  <Skeleton className="h-3 w-20" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Stage Events Table Shell */}
      <Card title="Recent Stage Events" padded={false}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="th">When</th>
                <th className="th">Lot</th>
                <th className="th">Stage</th>
                <th className="th">Worker</th>
                <th className="th">Weights</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5].map((row) => (
                <tr key={row} className="border-t border-line">
                  <td className="td"><Skeleton className="h-4 w-24" /></td>
                  <td className="td"><Skeleton className="h-4 w-20" /></td>
                  <td className="td"><Skeleton className="h-4 w-24" /></td>
                  <td className="td"><Skeleton className="h-4 w-20" /></td>
                  <td className="td"><Skeleton className="h-4 w-32" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
