import {ImagePlus, Link2, ArrowUpRight} from "lucide-react";

const PostComposer = () => {
  return (
    <section aria-label="Create a Fragment"
    className="rounded-2xl border border-border bg-surface p-4 sm:p-5"
    >
      <div className="flex min-w-0 gap-3">

        {/* Profile avatar placeholder */}
        <div aria-label="Your profile placeholder"
        className="flex size-10 shrink-0 items-center justify-center rounded-full border border-accent/20 bg-accent/10 text-sm font-medium text-accent"
        >
          Y
        </div>

        <div className="flex-1 min-w-0">

          {/* Input-style prompt */}
          <div className="flex min-h-12 items-center rounded-xl border border-border bg-background px-4 text-sm text-muted">
            What&apos;s on your mind?
          </div>

          {/* Composer actions */}
          <div className="flex flex-wrap mt-4 items-center justify-between gap-3">
              
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2 text-xs text-muted">
                <ImagePlus size={16} aria-hidden="true" />
                Image
              </span>

              <span className="inline-flex items-center gap-2 text-xs text-muted">
                <Link2 size={16} aria-hidden="true" />
                Link
              </span>
            </div>

            {/* Visual-only compose action */}
            <button type="button"
              disabled
              aria-label="Compose a Fragment,preview only"
              className="inline-flex items-center gap-2 rounded-lg bg-accent/15 px-4 py-2 text-xs font-medium text-accent opacity-80"
            >
              Compose
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>

          </div>
        </div>
      </div>
    </section>
  )
}

export default PostComposer;
