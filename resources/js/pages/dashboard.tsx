import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { DashboardStat } from '@/components/dashboard-stat';
import { EmptyState } from '@/components/empty-state';
import { PageHeading } from '@/components/page-heading';
import { Button } from '@/components/ui/button';
import { dashboard } from '@/routes';
const sections = [
    {
        title: "Today's learning schedule",
        empty: 'Make room for focused work',
        description:
            'Your study sessions will appear here when the study planner is available.',
    },
    {
        title: 'Upcoming tasks',
        empty: 'A clear starting point',
        description:
            'Assignments and assessment deadlines will appear here once your programme begins.',
    },
    {
        title: 'Skills overview',
        empty: 'Build evidence of your ability',
        description:
            'Skills will reflect demonstrated competence through exercises, assessments and projects.',
    },
    {
        title: 'Recent project activity',
        empty: 'Your engineering portfolio starts here',
        description:
            'Project milestones and code review activity will appear here as you build.',
    },
];
export default function Dashboard() {
    const { auth } = usePage().props;
    return (
        <>
            <Head title="Dashboard" />
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 p-4 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <PageHeading
                        title={`Welcome, ${auth.user.name}.`}
                        description="Your journey to mastery. Build understanding, apply your skills, and prove what you can do."
                    />
                    <span className="rounded-full border bg-muted px-3 py-1 text-xs font-medium">
                        Your learning workspace
                    </span>
                </div>
                <section className="overflow-hidden rounded-2xl border bg-primary p-6 text-primary-foreground sm:p-8">
                    <p className="text-xs font-semibold tracking-widest uppercase opacity-80">
                        Current learning programme
                    </p>
                    <h2 className="mt-4 max-w-xl text-2xl font-semibold sm:text-3xl">
                        Build the foundations.
                        <br />
                        Become the engineer.
                    </h2>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed opacity-80">
                        No programme enrolled yet. Ascend is being prepared for
                        Full-Stack Software Engineering, with AI Engineering
                        foundations introduced progressively.
                    </p>
                    <Button asChild variant="secondary" className="mt-6">
                        <Link href="/roadmap">
                            Explore My Roadmap{' '}
                            <ArrowUpRight className="size-4" />
                        </Link>
                    </Button>
                </section>
                <section
                    aria-label="Learning statistics"
                    className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
                >
                    <DashboardStat
                        label="Weekly study progress"
                        description="No study sessions recorded"
                    />
                    <DashboardStat
                        label="Lessons completed"
                        description="No lessons completed yet"
                    />
                    <DashboardStat
                        label="Assessment performance"
                        description="No assessments attempted"
                    />
                    <DashboardStat
                        label="Demonstrated skills"
                        description="No skill evidence recorded yet"
                    />
                </section>
                <div className="grid gap-6 lg:grid-cols-2">
                    {sections.map((section) => (
                        <section
                            key={section.title}
                            className="min-w-0 space-y-3"
                        >
                            <h2 className="text-base font-semibold">
                                {section.title}
                            </h2>
                            <EmptyState
                                title={section.empty}
                                description={section.description}
                            />
                        </section>
                    ))}
                </div>
                <section className="flex flex-wrap items-center justify-between gap-5 rounded-xl border bg-muted/40 p-6">
                    <div className="space-y-2">
                        <Sparkles className="size-5" />
                        <h2 className="font-semibold">
                            A mentor for the journey ahead
                        </h2>
                        <p className="max-w-xl text-sm text-muted-foreground">
                            AI-assisted explanations and guidance are planned.
                            You will stay in control of consequential changes to
                            your curriculum.
                        </p>
                    </div>
                    <Button asChild variant="outline">
                        <Link href="/ai-mentor">Visit AI Mentor</Link>
                    </Button>
                </section>
            </div>
        </>
    );
}
Dashboard.layout = { breadcrumbs: [{ title: 'Dashboard', href: dashboard() }] };
