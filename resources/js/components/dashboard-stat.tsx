export function DashboardStat({
    label,
    description,
}: {
    label: string;
    description: string;
}) {
    return (
        <article className="rounded-xl border bg-card p-5 text-card-foreground">
            <h2 className="text-sm text-muted-foreground">{label}</h2>
            <p className="my-3 text-3xl font-semibold" aria-label="No data yet">
                &mdash;
            </p>
            <p className="text-xs text-muted-foreground">{description}</p>
        </article>
    );
}
