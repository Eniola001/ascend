import type { ReactNode } from 'react';
export function EmptyState({
    title,
    description,
    action,
}: {
    title: string;
    description: string;
    action?: ReactNode;
}) {
    return (
        <div className="flex min-h-36 flex-col items-start justify-center gap-2 rounded-xl border border-dashed p-5">
            <p className="font-medium">{title}</p>
            <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
                {description}
            </p>
            {action}
        </div>
    );
}
