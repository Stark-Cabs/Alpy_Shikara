import { useEffect, useRef, useState } from "react";

/**
 * useCountUp — animates a number from 0 to `target` once its ref scrolls
 * into view. Uses requestAnimationFrame (not setInterval), runs once, and
 * jumps straight to the final value if the user prefers reduced motion.
 *
 * const [value, ref] = useCountUp(1000, { decimals: 0 });
 * <span ref={ref}>{value}</span>
 */
export function useCountUp(target, { duration = 1400, decimals = 0 } = {}) {
    const [value, setValue] = useState(0);
    const ref = useRef(null);
    const started = useRef(false);

    useEffect(() => {
        const node = ref.current;
        if (!node || typeof IntersectionObserver === "undefined") {
            setValue(target);
            return;
        }

        const prefersReduced =
            typeof window !== "undefined" &&
            window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

        const observer = new IntersectionObserver(
            (entries) => {
                const entry = entries[0];
                if (entry.isIntersecting && !started.current) {
                    started.current = true;

                    if (prefersReduced) {
                        setValue(target);
                        observer.unobserve(node);
                        return;
                    }

                    const start = performance.now();
                    const tick = (now) => {
                        const progress = Math.min((now - start) / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
                        setValue(Number((target * eased).toFixed(decimals)));
                        if (progress < 1) requestAnimationFrame(tick);
                    };
                    requestAnimationFrame(tick);
                    observer.unobserve(node);
                }
            },
            { threshold: 0.4 }
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, [target, duration, decimals]);

    return [value, ref];
}