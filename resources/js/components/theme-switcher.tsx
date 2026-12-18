import { Monitor, Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppearance } from '@/hooks/use-appearance';
export function ThemeSwitcher() {
    const { appearance, updateAppearance } = useAppearance();
    return (
        <div
            className="ml-auto flex gap-1"
            role="group"
            aria-label="Colour theme"
        >
            {(
                [
                    { value: 'light', Icon: Sun },
                    { value: 'dark', Icon: Moon },
                    { value: 'system', Icon: Monitor },
                ] as const
            ).map(({ value, Icon }) => (
                <Button
                    key={value}
                    variant={appearance === value ? 'secondary' : 'ghost'}
                    size="icon"
                    aria-label={`${value} theme`}
                    aria-pressed={appearance === value}
                    onClick={() => updateAppearance(value)}
                >
                    <Icon className="size-4" />
                </Button>
            ))}
        </div>
    );
}
