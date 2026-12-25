import { Card, PageHeader, Skeleton } from "@/components/ui";

export default function ReportsLoading() {
  return (
    <div className="space-y-6" data-loading-skeleton="true">
      <PageHeader
        title="Reports"
        description="Financial overview from real invoice and payment records. Production reports arrive with more history."
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total invoiced", hint: "invoices created" },
          { label: "Collected", hint: "fully paid" },
          { label: "Outstanding", hint: "unpaid balance" },
          { label: "Collection rate", hint: "collected ÷ invoiced" },
        ].map((item, idx) => (
          <div key={idx} className="card p-4 sm:p-5 space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted">{item.label}</span>
            <Skeleton className="h-8 w-24" />
            <span className="text-xs text-muted block">{item.hint}</span>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <Card title="Collected revenue by month">
          <div className="space-y-3 pt-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center gap-2">
                <Skeleton className="h-3.5 w-24" />
                <div className="flex-1 h-3 bg-cream rounded-full overflow-hidden">
                  <Skeleton className="h-full w-3/4" />
                </div>
                <Skeleton className="h-3.5 w-24" />
              </div>
            ))}
          </div>
        </Card>

        <Card title="Collected revenue by fiber type" description="Processing charges, scaled by amount collected">
          <div className="space-y-3 pt-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-2">
                <Skeleton className="h-3.5 w-32" />
                <div className="flex-1 h-3 bg-cream rounded-full overflow-hidden">
                  <Skeleton className="h-full w-1/2" />
                </div>
                <Skeleton className="h-3.5 w-24" />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
