import { Compass, Sparkles } from "lucide-react";
import { displayFont } from "@/app/fonts";

// Trending topic data structure.
type TrendingTopic = {
    id: string;
    name: string;
    category: string;
    description: string;
};

// Suggested user data structure.
type AvatarTone = "violet" | "sage" | "amber";

type SuggestedPerson = {
    id: string;
    name: string;
    username: string;
    initials: string;
    interest: string;
    avatarTone: AvatarTone;
};

// Static example topics.
const trendingTopics: TrendingTopic[] = [
    {
        id: "topic-001",
        name: "Artificial Creativity",
        category: "Technology & Ideas",
        description: "Where imagination meets emerging technology.",
    },
    {
        id: "topic-002",
        name: "Idependent Cinema",
        category: "Film & Culture",
        description: "Stories that move beyond the familier.",
    },
    {
        id: "topic-003",
        name: "Photography",
        category: "Art & Expression",
        description: "New perspectives on the everybody.",
    },
];

// Static example people.
const suggestedPeople: SuggestedPerson[] = [
    {
        id: "person-001",
        name: "Leah Morgan",
        username: "leahmorgan",
        initials: "LM",
        interest: "Film photography & visual storytelling",
        avatarTone: "violet",
    },
    {
        id: "person-002",
        name: "Arjun Mehta",
        username: "arjunmehta",
        initials: "AM",
        interest: "Design systems & creative technology",
        avatarTone: "sage",
    },
    {
        id: "person-003",
        name: "Nia Brooks",
        username: "niabrooks",
        initials: "NB",
        interest: "Independent cinema & essays",
        avatarTone: "amber",
    },
];

// Consistent avatar styling.
const avatarStyles: Record<AvatarTone, string> = {
    violet: "border-accent/25 bg-accent/15 text-accent",
    sage: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
    amber: "border-amber-400/20 bg-amber-400/10 text-amber-300",
}

const DiscoveryPanel = () => {
  return (
    <aside
    aria-label="Discover on Orphic"
    className="min-w-0 space-y-8"
    >
        {/* Trending topics */}
        <section className="rounded-2xl border border-border bg-surface p-4 sm:p-5">

            <div className="flex items-center justify-between">
                <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-accent">
                        Explore ideas
                    </p>

                    <h2 className={`${displayFont.className} mt-2 text-2xl text-foreground`}>
                        Trending on Orphic
                    </h2>
                </div>

                <Compass 
                size={20}
                strokeWidth={1.5}
                className="text-muted"
                aria-hidden="true"
                />
            </div>

            <ol className="mt-5 divide-y divide-border">
                {trendingTopics.map((topic, index)=>(
                    <li
                    key={topic.id}
                    className="group py-4 first:pt-0 last:pb-0"
                    >
                        <div className="flex gap-3">

                            <span className="text-xs pt-0.5 tabular-nums text-muted/60">
                                0{index + 1}
                            </span>

                            <div className="min-w-0">
                                <p className="uppercase text-[10px] tracking-[0.14em] text-accent">
                                    {topic.category}
                                </p>

                                <h3 className="text-sm mt-1 font-medium text-foreground transition-colors group-hover:text-accent">
                                    {topic.name}
                                </h3>

                                <p className="text-xs mt-1 leading-5 text-muted">
                                    {topic.description}
                                </p>
                            </div>
                        </div>
                    </li>
                ))}
            </ol>
        </section>


        {/* Suggested people */}
        <section className="rounded-2xl border border-border bg-surface p-4 sm:p-5">

            <div className="flex items-center justify-between">
                <div>
                    <p className="font-medium text-[10px] uppercase tracking-[0.2em] text-accent">
                        Find your people
                    </p>

                    <h2 className={`${displayFont.className} mt-2 text-2xl text-foreground`}>
                        Suggested for you
                    </h2>
                </div>

                <Sparkles 
                    size={19}
                    strokeWidth={1.5}
                    className="text-muted"
                    aria-hidden="true"
                />
            </div>

            <ul className="mt-5 space-y-5">
                {suggestedPeople.map((person) => (
                    <li
                    key={person.id}
                    className="flex min-w-0 items-start gap-3"
                    >
                        {/* Avatar placeholder */}
                        <div aria-hidden="true"
                            className={`flex size-10 shrink-0 items-center justify-center rounded-full border text-xs font-medium ${avatarStyles[person.avatarTone]}`}
                        >
                            {person.initials}
                        </div>

                        {/* Person information */}
                        <div className="flex-1 min-w-0">
                            <h3 className="truncate text-xs font-medium text-foreground">
                                {person.name}
                            </h3>

                            <p className="text-muted mt-0.5 text-[11px]">
                                @{person.username}
                            </p>

                            <p className="text-xs mt-2 leading-5 text-muted">
                                {person.interest}
                            </p>
                        </div>
                    </li>
                ))}
            </ul>

            <div className="mt-5 border-t border-border pt-4">
                <p className="text-xs leading-5 text-muted">
                    Interesting people often share more than
                    just the same interests.
                </p>
            </div>
        </section>

    </aside>
  )
}

export default DiscoveryPanel;
