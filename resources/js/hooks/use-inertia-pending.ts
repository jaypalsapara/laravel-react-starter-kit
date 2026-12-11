import { router } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export function useInertiaPending() {
    const [isPending, setIsPending] = useState<boolean>(false);

    useEffect(() => {
        const removeStart = router.on('start', () => setIsPending(true));
        const removeFinish = router.on('finish', () => setIsPending(false));

        return () => {
            removeStart();
            removeFinish();
        };
    }, []);

    return isPending;
}
