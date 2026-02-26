import { useEffect, useRef } from 'react';

/**
 * A custom hook that sets up an interval and clears it on unmount.
 * It uses a ref to keep track of the latest callback to avoid stale closures
 * without needing to restart the interval.
 */
export function useInterval(callback: () => void, delay: number | null) {
    const savedCallback = useRef(callback);

    // Remember the latest callback if it changes.
    useEffect(() => {
        savedCallback.current = callback;
    }, [callback]);

    // Set up the interval.
    useEffect(() => {
        if (delay !== null) {
            const id = setInterval(() => savedCallback.current(), delay);
            return () => clearInterval(id);
        }
    }, [delay]);
}
