import type { Metadata } from "next";
import PulseFeed from "@/components/platform/PulseFeed";
import DiscoveryPanel from "@/components/platform/DiscoveryPanel";

export const metadata: Metadata = {
    title: "Pulse",
    description: "Your daily current of conversations, discoveries, and perspectives.",
}

const PulsePage = () => {
  return (
    <main className="min-w-0 w-full px-4 py-8 sm:px-6 sm:py-10 lg:px-8">

      <div className="mx-auto grid w-full min-w-0 max-w-310 grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,1fr)_280px] xl:gap-8">

        {/* Central Pulse Feed */}
        <div className="min-w-0 w-full">
          <PulseFeed />
        </div>

        {/* Right Discovery Panel */}
        <div className="min-w-0 w-full">
          <DiscoveryPanel />
        </div>

      </div>

    </main>
  )
}

export default PulsePage;
