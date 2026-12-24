"use client"

import { useState } from "react";
import {ArrowUpRight} from "lucide-react";

type PostComposerProps = {
  onCreatePost: (content: string) => void;
};

const MAX_LENGTH = 500;

const PostComposer = ({
  onCreatePost, 
}: PostComposerProps) => {

  const [content, setContent] = useState("");

  const handleSubmit: React.ComponentProps<"form">["onSubmit"] = (event) => {
    event.preventDefault();

    const trimmedContent = content.trim();

    if(!trimmedContent) return;

    onCreatePost(trimmedContent);
    setContent("");
  };

  const isEmpty = content.trim().length === 0;

  return (
    <section aria-label="Create a Fragment"
    className="rounded-2xl border border-border bg-surface p-4 sm:p-5"
    >
      <form onSubmit={handleSubmit}>

      {/* Composer heading */}
       <div className="flex items-center justify-between gap-3">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-accent">
            Your Fragment
          </p>

          <span className="text-muted text-[10px]">
            TEXT / 500
          </span>
       </div>

       <div className="mt-5 flex min-w-0 gap-3">

        {/* Demo profile avatar */}
          <div
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center rounded-full border border-accent/20 bg-accent/10 text-sm font-medium text-accent">
            Y
          </div>

          <div className="min-w-0 flex-1">

            {/* Controlled textarea */}
            <label htmlFor="fragment-content" className="sr-only">
              What&apos;s on your mind?
            </label>

            <textarea
              id="fragment-content"
              value={content}
              onChange={(event) => setContent(event.target.value)}
              maxLength={MAX_LENGTH}
              rows={4}
              placeholder="What&apos;s on your mind?"
              aria-describedby="fragment-counter"
              className="min-h-28 w-full resize-y rounded-xl border border-border bg-background p-4 text-sm leading-7 text-foreground placeholder:text-muted/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              />

              {/* Character counter */}
              <div className="mt-2 flex items-center justify-between gap-3">
                <p 
                  id="fragment-counter"
                  className="text-xs text-muted"
                  aria-live="polite"
                >
                  {content.length} / {MAX_LENGTH} characters
                </p>

                <span className="uppercase text-[10px] tracking-wider text-muted/60">
                  A thought worth sharing
                </span>
              </div>

              {/* Submit Action */}
              <div className="flex mt-4 justify-end">
                <button
                  type="submit"
                  disabled={isEmpty}
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-xs font-medium text-background transition-colors hover:bg-accent/85 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  Share Fragment
                  <ArrowUpRight size={15} aria-hidden="true"/>
                </button>
              </div>

          </div>
       </div>
      </form>
    </section>
  );
}

export default PostComposer;
