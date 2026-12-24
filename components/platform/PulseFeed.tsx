import { displayFont } from "@/app/fonts";
import PulseInteractions from "./PulseInteractions";

const PulseFeed = () => {
return (
    <section className="min-w-0">

        {/* Greeting */}
        <header className="mb-8">
            <p className="uppercase font-medium text-[11px] tracking-[0.22em] text-accent">
                YOUR SPACE / PULSE
            </p>

            <h1 className={`${displayFont.className} mt-3 text-4xl leading-tight tracking-tight text-foreground sm:text-5xl`}>
                Good morning.
            </h1>

            <p className="max-w-lg mt-3 text-sm leading-7 text-muted">
                Here&apos;s what&apos;s moving across Orphic today.
                Explore new perspectives and join the conversations
                that stay with you.
            </p>
        </header>

        {/* Interactive section - Client Component */}
        <PulseInteractions />

    </section>
)
}

export default PulseFeed;
