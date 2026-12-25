import { Card, PageHeader, Skeleton } from "@/components/ui";

export default function CustomersLoading() {
  return (
    <div className="space-y-6" data-loading-skeleton="true">
      <PageHeader
        title="Customers"
        description="Fiber profiles that persist across seasons and clips."
        actions={<div className="btn-primary pointer-events-none opacity-60">+ New Customer</div>}
      />

      <Card padded={false}>
        <div className="p-3 border-b border-line">
          <Skeleton className="h-10 w-full sm:w-80 rounded-xl" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="th">Name</th>
                <th className="th">Farm</th>
                <th className="th">Location</th>
                <th className="th">Contact</th>
                <th className="th">Orders</th>
                <th className="th">Lots</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5, 6].map((row) => (
                <tr key={row} className="border-t border-line">
                  <td className="td"><Skeleton className="h-4 w-32" /></td>
                  <td className="td"><Skeleton className="h-4 w-28" /></td>
                  <td className="td"><Skeleton className="h-4 w-24" /></td>
                  <td className="td"><Skeleton className="h-4 w-36" /></td>
                  <td className="td"><Skeleton className="h-4 w-8" /></td>
                  <td className="td"><Skeleton className="h-4 w-8" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
