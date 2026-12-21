import { formatDate } from "@/lib/date";
import { EmailThreadControls } from "./email-thread-controls";

// One email, quoted in a post: a bordered card on its own surface, with a
// header (sender, recipient, direction) above a divider and the message
// below, a step smaller and tighter than the article, so it reads as a piece
// of correspondence set into the post rather than part of its prose.
// Server-rendered: collapsing is a native <details>, so the text is in the
// HTML and the toggle works without JavaScript and from the keyboard.
//
//   <Email from="Miloš" to="Support" direction="out" date="2026-12-01" id="first">
//
//   The body, in Markdown. <Highlight>Highlighted</Highlight> words stay the
//   original words, only marked.
//
//   </Email>
//
// `direction` is "in" (the default) or "out", for what the author sent.
// `excerpt` labels a quote that isn't the whole message, so a fragment never
// passes for the complete email. `id` is the anchor: /blog/post#first.
// `collapsible` lets the reader fold the body away; `collapsed` starts it
// folded. Plain attributes, not `open={false}`: next-mdx-remote strips
// JavaScript expressions from posts.
export function Email({
  from,
  to,
  subject,
  date,
  id,
  direction = "in",
  excerpt = false,
  collapsible = false,
  collapsed = false,
  children,
}) {
  const outgoing = direction === "out";
  const foldable = collapsible || collapsed;

  // Spans, not paragraphs: the header also sits inside <summary>, which only
  // takes phrasing content.
  const header = (
    <span className="flex items-start gap-2.5 px-3 py-2.5 text-left text-xs md:px-4 md:text-sm">
      <EnvelopeIcon
        className={`mt-0.5 size-3.5 shrink-0 md:size-4 ${outgoing ? "text-accent" : "text-muted"}`}
      />
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span className="text-muted">
            <span className="text-strong font-bold">{from}</span>
            {to && (
              <>
                {" → "}
                <span className="text-strong">{to}</span>
              </>
            )}
          </span>
          <span className="text-[0.625rem] tracking-wider uppercase md:text-xs">
            <span className={outgoing ? "text-accent" : "text-muted"}>
              {outgoing ? "Outgoing" : "Incoming"}
            </span>
            {excerpt && <span className="text-muted"> · Excerpt</span>}
          </span>
        </span>
        {(subject || date) && (
          <span className="text-muted mt-1 flex flex-wrap justify-between gap-x-4">
            {subject && <span className="text-strong">{subject}</span>}
            {date && <time dateTime={date}>{formatDate(date)}</time>}
          </span>
        )}
      </span>
      {foldable && (
        <span
          aria-hidden="true"
          className="text-muted leading-none group-open:rotate-90"
        >
          ›
        </span>
      )}
    </span>
  );

  // One step smaller than the article, like captions, with tighter lines.
  // Left-aligned and unhyphenated: the words are someone else's, so the
  // browser shouldn't break them. The [&_x] variants outrank the article's
  // own paragraph and list classes, and the last block loses its margin.
  const body = (
    <div className="border-t border-gray-200 px-3 py-3 text-left text-xs hyphens-none md:px-4 md:text-sm lg:text-base dark:border-gray-700 [&_ol]:mb-3 [&_ol]:text-[1em] [&_ol]:leading-relaxed [&_p]:mb-3 [&_p]:leading-relaxed [&_ul]:mb-3 [&_ul]:text-[1em] [&_ul]:leading-relaxed [&>*:last-child]:mb-0">
      {children}
    </div>
  );

  return (
    <article
      id={id}
      aria-label={`${outgoing ? "Outgoing" : "Incoming"} email from ${from}${to ? ` to ${to}` : ""}`}
      className="email my-6 scroll-mt-16 rounded-sm border border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-white/3"
    >
      {foldable ? (
        <details open={!collapsed} className="group">
          <summary className="block cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            {header}
          </summary>
          {body}
        </details>
      ) : (
        <>
          {header}
          {body}
        </>
      )}
    </article>
  );
}

function EnvelopeIcon({ className }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      aria-hidden="true"
      className={className}
    >
      <rect x="1.5" y="3.5" width="13" height="9" rx="1" />
      <path d="m2 4 6 5 6-5" />
    </svg>
  );
}

// Emails in the order they were sent, under the thread's subject. `controls`
// adds expand all / collapse all, the one part that needs JavaScript; it only
// acts on emails that are `collapsible`.
export function EmailThread({ subject, id, controls = false, children }) {
  return (
    <section
      id={id}
      aria-label={subject ? `Email thread: ${subject}` : "Email thread"}
      className="email-thread my-6 scroll-mt-16"
    >
      {(subject || controls) && (
        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-4 border-b border-gray-200 pb-2 dark:border-gray-700">
          {subject && (
            <p className="text-strong text-left text-xs font-bold md:text-sm">
              {subject}
            </p>
          )}
          {controls && <EmailThreadControls />}
        </div>
      )}
      {/* The emails' own margins collapse into these. */}
      <div className="[&>.email]:my-3 [&>.email:first-child]:mt-4 [&>.email:last-child]:mb-0">
        {children}
      </div>
    </section>
  );
}

// Marks the words that matter in a quote without changing them.
export function Highlight({ children }) {
  return (
    <mark className="bg-accent-light text-accent-dark rounded-sm px-0.5">
      {children}
    </mark>
  );
}
