import { Head, Link } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
import { ThemeSwitcher } from '@/components/theme-switcher';
import { Button } from '@/components/ui/button';
import { dashboard, login, register } from '@/routes';
export default function Welcome() {
    return (
        <>
            <Head title="Your journey to mastery" />
            <div className="min-h-svh bg-background text-foreground">
                <header className="mx-auto flex max-w-7xl items-center gap-3 p-5">
                    <AppLogoIcon className="size-8" />
                    <span className="text-lg font-semibold">Ascend</span>
                    <ThemeSwitcher />
                    <Button asChild variant="ghost">
                        <Link href={login()}>Log in</Link>
                    </Button>
                </header>
                <main className="mx-auto max-w-7xl px-6 py-20 sm:py-32">
                    <p className="text-sm font-medium tracking-widest text-muted-foreground uppercase">
                        Your journey to mastery.
                    </p>
                    <h1 className="mt-6 max-w-4xl text-5xl leading-tight font-semibold tracking-tight sm:text-7xl">
                        Learn with purpose.
                        <br />
                        Build with confidence.
                    </h1>
                    <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
                        A focused workspace for your journey into full-stack
                        software engineering and AI. Develop understanding.
                        Practise deliberately. Demonstrate mastery.
                    </p>
                    <div className="mt-10 flex flex-wrap gap-3">
                        <Button asChild size="lg">
                            <Link href={register()}>Create your account</Link>
                        </Button>
                        <Button asChild variant="outline" size="lg">
                            <Link href={dashboard()}>Open workspace</Link>
                        </Button>
                    </div>
                    <div className="mt-20 grid gap-8 border-t pt-8 md:grid-cols-3">
                        {[
                            'Structured learning',
                            'Demonstrated competence',
                            'Engineering judgement',
                        ].map((title, index) => (
                            <div key={title}>
                                <p className="text-xs text-muted-foreground">
                                    0{index + 1}
                                </p>
                                <h2 className="mt-2 font-medium">{title}</h2>
                            </div>
                        ))}
                    </div>
                </main>
            </div>
        </>
    );
}
