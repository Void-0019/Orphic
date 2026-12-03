import PulseFeed from "@/components/platform/PulseFeed";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Pulse",
    description: "Your daily current of conversations, discoveries, and perspectives.",
}

const PulsePage = () => {
  return (
    <main className="min-w-0 w-full px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto w-full max-w-190 min-w-0">
        <PulseFeed />
      </div>
    </main>
  )
}

export default PulsePage;
