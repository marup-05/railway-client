import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 p-8">
      <div className="space-y-2 text-center">
        <p className="text-sm font-medium text-muted-foreground">
          Foundation setup
        </p>
        <h1 className="text-3xl font-bold tracking-tight">Railway Express</h1>
        <p className="max-w-md text-muted-foreground">
          Ticket booking and management system. The frontend shell is running.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <Button>Search trains</Button>
        <Button variant="outline">View schedules</Button>
      </div>

      <p className="text-xs text-muted-foreground">
        Guest browsing only. Authentication, booking, and payments are not
        implemented yet.
      </p>
    </main>
  );
}
