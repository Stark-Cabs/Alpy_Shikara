import { useEffect, useRef, useState } from "react";

/**
 * <Reveal> — fades + lifts children into place when they enter the viewport.
 *
 * Deliberately NOT using a heavy animation library: a single IntersectionObserver
 * per element, animating only `opacity` + `transform` (GPU-compositable, no
 * layout thrash), and disconnecting itself the moment it has fired once.
 * `prefers-reduced-motion` is handled globally in index.css (transition
 * duration collapses to ~0), so this component doesn't need its own branch.
 *
 * Usage:
 *   <Reveal><h2>Heading</h2></Reveal>
 *   <Reveal as="li" delay={120}>Second item</Reveal>
 */
export default function Reveal({
    children,
    as: Tag = "div",
    className = "",
    delay = 0,
    once = true,
}) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node) return;

        // If the browser can't do IntersectionObserver for some reason, just show it.
        if (typeof IntersectionObserver === "undefined") {
            setVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setVisible(true);
                        if (once) observer.unobserve(node);
                    } else if (!once) {
                        setVisible(false);
                    }
                });
            },
            { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, [once]);

    return (
        <Tag
            ref={ref}
            className={`reveal ${visible ? "reveal-visible" : ""} ${className}`}
            style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
        >
            {children}
        </Tag>
    );
}