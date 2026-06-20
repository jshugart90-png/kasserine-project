import { getAdminMetrics } from "@/lib/admin-actions";

const metricCards = [
  {
    key: "seatsUsed",
    label: "Seats used",
    format: (metrics: Awaited<ReturnType<typeof getAdminMetrics>>) =>
      `${metrics.seatsUsed} of ${metrics.seatLimit}`,
    detail: "Leaders with at least one session",
  },
  {
    key: "weeklyActiveUsers",
    label: "Weekly active users",
    format: (metrics: Awaited<ReturnType<typeof getAdminMetrics>>) =>
      String(metrics.weeklyActiveUsers),
    detail: "Distinct users with activity in the last 7 days",
  },
  {
    key: "sessionsThisMonth",
    label: "Sessions this month",
    format: (metrics: Awaited<ReturnType<typeof getAdminMetrics>>) =>
      String(metrics.sessionsThisMonth),
    detail: "New coaching sessions started this calendar month",
  },
] as const;

export default async function AdminPage() {
  const metrics = await getAdminMetrics();

  return (
    <main className="mx-auto max-w-[var(--maxw)] px-7 py-16">
      <p className="font-mono text-xs tracking-[0.22em] text-brass uppercase">
        Admin
      </p>
      <h1 className="mt-4 font-serif text-3xl font-medium text-bone">
        Adoption overview
      </h1>
      <p className="mt-4 max-w-prose text-bone/70">
        Aggregate counts for your organization. Session content is never visible
        here.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {metricCards.map((card) => (
          <section
            key={card.key}
            className="rounded-sm border border-[var(--line)] bg-slate p-6"
          >
            <p className="font-mono text-[11px] tracking-[0.16em] text-brass uppercase">
              {card.label}
            </p>
            <p className="mt-4 font-serif text-4xl font-medium leading-none text-bone">
              {card.format(metrics)}
            </p>
            <p className="mt-4 text-sm text-bone/55">{card.detail}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
