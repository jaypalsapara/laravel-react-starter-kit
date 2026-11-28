import { Button } from '@/components/ui/button';
import { ComponentProps } from 'react';
import { Spinner } from '@/components/ui/spinner';
import { cn } from 'cn';

interface Props extends ComponentProps<typeof Button> {
    isProcessing?: boolean;
}

export default function ButtonWithLoader({
    children,
    isProcessing = false,
    ...props
}: Props) {
    return (
        <Button {...props}>
            <span
                className={cn(
                    '[display:inherit] transition-all',
                    isProcessing ? 'opacity-0' : 'opacity-100',
                )}
            >
                {children}
            </span>

            <span
                aria-hidden
                className={cn(
                    'pointer-events-none absolute flex items-center justify-center transition-all',
                    isProcessing ? 'opacity-100' : 'opacity-0',
                )}
            >
                <Spinner />
            </span>
        </Button>
    );
}
