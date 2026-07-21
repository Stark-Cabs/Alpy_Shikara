import Reveal from "./Reveal";
import { useCountUp } from "../lib/useCountUp";

export default function StatCard({ stat, delay = 0 }) {
    const [value, ref] = useCountUp(stat.value, { decimals: stat.decimals ?? 0 });
    return (
        <Reveal delay={delay} className="text-center">
            <div ref={ref} className="font-display text-3xl sm:text-4xl text-ivory-soft">
                {value}
                <span className="text-brass">{stat.suffix}</span>
            </div>
            <p className="mt-1.5 text-[13px] text-ivory-soft/60 tracking-wide">{stat.label}</p>
        </Reveal>
    );
}