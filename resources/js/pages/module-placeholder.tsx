import { Head, Link } from '@inertiajs/react';
import { EmptyState } from '@/components/empty-state';
import { PageHeading } from '@/components/page-heading';
import { Button } from '@/components/ui/button';
import { dashboard } from '@/routes';
export default function ModulePlaceholder({
    title,
    description,
}: {
    title: string;
    description: string;
}) {
    return (
        <>
            <Head title={title} />
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 p-4 sm:p-8">
                <PageHeading title={title} description={description} />
                <EmptyState
                    title="Planned for a future release"
                    description="This workspace is part of the Ascend roadmap. There is nothing to configure here yet."
                    action={
                        <Button asChild variant="outline" className="mt-3">
                            <Link href={dashboard()}>Back to dashboard</Link>
                        </Button>
                    }
                />
            </div>
        </>
    );
}
