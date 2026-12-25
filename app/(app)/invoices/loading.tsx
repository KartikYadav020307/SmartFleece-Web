import { Card, PageHeader, Skeleton } from "@/components/ui";

export default function InvoicesLoading() {
  return (
    <div className="space-y-6" data-loading-skeleton="true">
      <PageHeader
        title="Invoices"
        description="Generated automatically when orders complete, from actual processed weight."
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Invoices", hint: "all statuses" },
          { label: "Outstanding", hint: "total across shown invoices" },
          { label: "Paid this month", hint: "fully paid invoices" },
          { label: "Tax", hint: "configured mill tax" },
        ].map((item, idx) => (
          <div key={idx} className="card p-4 sm:p-5 space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted">{item.label}</span>
            <Skeleton className="h-8 w-24" />
            <span className="text-xs text-muted block">{item.hint}</span>
          </div>
        ))}
      </div>

      <Card padded={false}>
        <div className="p-3 border-b border-line flex gap-1">
          <Skeleton className="h-9 w-12 rounded-lg" />
          <Skeleton className="h-9 w-18 rounded-lg" />
          <Skeleton className="h-9 w-18 rounded-lg" />
          <Skeleton className="h-9 w-16 rounded-lg" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="th">Invoice</th>
                <th className="th">Order</th>
                <th className="th">Customer</th>
                <th className="th">Issued</th>
                <th className="th">Total</th>
                <th className="th">Paid</th>
                <th className="th">Due</th>
                <th className="th">Status</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5].map((row) => (
                <tr key={row} className="border-t border-line">
                  <td className="td"><Skeleton className="h-4 w-24" /></td>
                  <td className="td"><Skeleton className="h-4 w-18" /></td>
                  <td className="td"><Skeleton className="h-4 w-28" /></td>
                  <td className="td"><Skeleton className="h-4 w-20" /></td>
                  <td className="td"><Skeleton className="h-4 w-16" /></td>
                  <td className="td"><Skeleton className="h-4 w-16" /></td>
                  <td className="td"><Skeleton className="h-4 w-16" /></td>
                  <td className="td"><Skeleton className="h-5 w-18 rounded-full" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
