import { Card, PageHeader, Skeleton } from "@/components/ui";

export default function OrdersLoading() {
  return (
    <div className="space-y-6" data-loading-skeleton="true">
      <PageHeader
        title="Orders"
        description="Processing orders from intake to pickup."
        actions={<div className="btn-primary pointer-events-none opacity-60">+ New Order</div>}
      />

      <Card padded={false}>
        <div className="p-3 border-b border-line flex flex-wrap gap-2 items-center">
          <div className="flex-1 min-w-56">
            <Skeleton className="h-10 w-full rounded-xl" />
          </div>
          <div className="flex gap-1 flex-wrap">
            <Skeleton className="h-9 w-12 rounded-lg" />
            <Skeleton className="h-9 w-20 rounded-lg" />
            <Skeleton className="h-9 w-24 rounded-lg" />
            <Skeleton className="h-9 w-24 rounded-lg" />
            <Skeleton className="h-9 w-20 rounded-lg" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="th">Order</th>
                <th className="th">Customer</th>
                <th className="th">Received</th>
                <th className="th">Product</th>
                <th className="th">Lots</th>
                <th className="th">Status</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5, 6].map((row) => (
                <tr key={row} className="border-t border-line">
                  <td className="td"><Skeleton className="h-4 w-24" /></td>
                  <td className="td"><Skeleton className="h-4 w-36" /></td>
                  <td className="td"><Skeleton className="h-4 w-20" /></td>
                  <td className="td"><Skeleton className="h-4 w-28" /></td>
                  <td className="td"><Skeleton className="h-4 w-8" /></td>
                  <td className="td"><Skeleton className="h-5 w-24 rounded-full" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
