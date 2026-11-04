import { displayFont } from "@/app/fonts";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Pulse",
    description: "Your daily current of conversations, discoveries, and perspectives.",
}

const PulsePage = () => {
  return (
    <main className="min-h-screen">
        <div className="mx-auto max-w-300 px-4 py-10 sm:px-6 lg:px-8">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-accent">YOUR ORPHIC SPACE</p>

            <h1 className={`${displayFont.className} mt-4 text-5xl text-foreground sm:text-6xl`}>
                Pulse<span className="text-accent">.</span>
            </h1>

            <p className="mt-4 max-w-lg leading-7 text-muted">
                A living thread of ideas, conversations, and moments
                from across your world.
            </p>
        </div>

    </main>
  )
}

export default PulsePage;
