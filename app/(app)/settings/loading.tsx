import { Card, PageHeader, Skeleton } from "@/components/ui";

export default function SettingsLoading() {
  return (
    <div className="space-y-6" data-loading-skeleton="true">
      <PageHeader
        title="Settings"
        description="Mill configuration — owner access for stage and pricing editing."
      />

      <Card
        title="Production Stage Pipeline"
        description="The sequence every lot flows through. Reorder with the arrows; edits save when you leave a field."
      >
        <div className="space-y-2">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="flex items-center gap-3 border border-line rounded-lg px-3 py-2 bg-white">
              <Skeleton className="h-4 w-6" />
              <Skeleton className="h-4 w-32 flex-1" />
              <Skeleton className="h-5 w-16 rounded-full" />
              <Skeleton className="h-4 w-16" />
            </div>
          ))}
        </div>
      </Card>

      <Card
        title="Pricing & Invoicing"
        description="Invoices bill actual processed weight at these rates. Currency and tax are fully configurable."
      >
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="space-y-1.5">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-10 w-full rounded-xl" />
            </div>
          ))}
        </div>
      </Card>

      <Card
        title="Machines & Equipment"
        description="Registry behind the machine picker on stage events, and the utilization view on Production."
      >
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between border border-line rounded-lg p-3 bg-white">
              <div className="space-y-1">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-48" />
              </div>
              <Skeleton className="h-5 w-20 rounded-full" />
            </div>
          ))}
        </div>
      </Card>

      <div className="grid lg:grid-cols-2 gap-4">
        <Card title="Users" description="Managed mill accounts">
          <div className="divide-y divide-line">
            {[1, 2, 3].map((i) => (
              <div key={i} className="py-2.5 flex items-center justify-between">
                <div className="space-y-1">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-3 w-40" />
                </div>
                <Skeleton className="h-5 w-16 rounded-full" />
              </div>
            ))}
          </div>
        </Card>

        <Card title="Notifications" description="Recent delivery logs">
          <div className="divide-y divide-line">
            {[1, 2, 3].map((i) => (
              <div key={i} className="py-2.5 space-y-1">
                <div className="flex items-center gap-2">
                  <Skeleton className="h-4 w-14 rounded-full" />
                  <Skeleton className="h-4 w-48 flex-1" />
                </div>
                <Skeleton className="h-3 w-32" />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
