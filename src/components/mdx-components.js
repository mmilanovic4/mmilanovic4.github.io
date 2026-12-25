import Link from "next/link";
import { CursorDemo } from "./cursor-demo";
import { Email, EmailThread, Highlight } from "./email";
import { LoopVideo } from "./loop-video";

// Root-relative and without a file extension: another page on this site,
// not an asset like /rss.xml and not a protocol-relative //host URL.
const isInternalPage = (href) => /^\/(?!\/)[^.]*$/.test(href ?? "");

// `![Caption](/blog/clip.mp4)` plays a silent loop, so a post can hold a short
// clip with the same Markdown it uses for an image.
const isVideo = (src) => /\.(mp4|webm)$/i.test(src ?? "");

// `![Caption](/blog/photo.webp "1200x1600")`: the title carries the file's
// width and height, so the browser reserves the space before the file loads
// and the text below doesn't jump -- nor the reading progress line with it.
// A missing size fails the build instead of quietly bringing the jump back.
const sizeOf = (src, title) => {
  const [, width, height] = /^(\d+)x(\d+)$/.exec(title ?? "") ?? [];
  if (!width)
    throw new Error(
      `Add the size to ${src}: ![Caption](${src} "WIDTHxHEIGHT")`,
    );
  return { width: Number(width), height: Number(height) };
};

const Media = ({ src, alt, width, height, maxHeight, className = "w-full" }) =>
  isVideo(src) ? (
    <LoopVideo
      src={src}
      alt={alt}
      width={width}
      height={height}
      maxHeight={maxHeight}
      className={className}
    />
  ) : (
    // Lazy, so React leaves these out of the RSC preload hints: otherwise
    // every prefetched post link preloads that post's images.
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={`rounded ${className}`}
      loading="lazy"
      decoding="async"
    />
  );

const Caption = ({ children }) => (
  <p className="text-muted mt-2 text-center text-xs md:text-sm lg:text-base">
    {children}
  </p>
);

export const mdxComponents = {
  // Components a post can use as `<Name />` on a line of its own.
  CursorDemo,
  Email,
  EmailThread,
  Highlight,
  a: ({ href, ...props }) =>
    isInternalPage(href) ? (
      <Link href={href} {...props} />
    ) : (
      <a href={href} {...props} />
    ),
  p: ({ children, ...props }) => {
    const childArray = Array.isArray(children) ? children : [children];
    const hasImage = childArray.some(
      (child) => child?.props?.src || child?.type?.name === "img",
    );

    // Images on consecutive lines, with no blank line between them, share a
    // paragraph and sit side by side, cropped to the same shape.
    const images = childArray.filter((child) => child?.props?.src);
    const onlyImages = childArray.every(
      (child) => child?.props?.src || /^\s*$/.test(child ?? ""),
    );

    if (images.length > 1 && onlyImages) {
      return (
        <div className="my-6 grid grid-cols-2 gap-2 md:gap-3">
          {images.map(({ props: { src, alt, title } }) => (
            <figure key={src}>
              <Media
                src={src}
                alt={alt}
                {...sizeOf(src, title)}
                className="aspect-3/4 w-full object-cover"
              />
              {alt && <Caption>{alt}</Caption>}
            </figure>
          ))}
        </div>
      );
    }

    if (hasImage) return <>{childArray}</>;

    // A paragraph that is nothing but emphasis (`_Added Sep 30, 2026._`) is a
    // note about the text, not part of it, so it gets the same muted, one-step
    // smaller treatment as the post date and image captions. The wider gap
    // above sets an update apart from the end of the post.
    const isNote = childArray.length === 1 && childArray[0]?.type === "em";

    if (isNote) {
      return (
        <p
          className="text-muted mt-10 mb-4 text-xs md:text-sm lg:text-base"
          {...props}
        >
          {children}
        </p>
      );
    }

    return (
      <p className="mb-4 leading-loose" {...props}>
        {children}
      </p>
    );
  },
  h2: (props) => (
    <h2
      className="text-strong mt-8 mb-3 text-base font-bold md:text-lg lg:text-xl"
      {...props}
    />
  ),
  h3: (props) => (
    <h3
      className="text-strong mt-6 mb-2 text-sm font-bold md:text-base lg:text-lg"
      {...props}
    />
  ),
  img: ({ src, alt, title }) => (
    <div className="my-6">
      {/* A clip on its own is usually a portrait one from a phone: capped at
          the screen height instead of stretched to the column's width. */}
      <Media
        src={src}
        alt={alt}
        {...sizeOf(src, title)}
        maxHeight={isVideo(src) ? "80vh" : undefined}
      />
      {alt && <Caption>{alt}</Caption>}
    </div>
  ),
  figure: (props) => <figure className="my-4" {...props} />,
  // A quote set apart from the text. An attribution under it is an all-italic
  // line, so it gets the muted note style from `p` above.
  blockquote: (props) => (
    <blockquote
      className="my-6 border-l-2 border-gray-300 pl-4 md:pl-5 dark:border-gray-600 [&>p:last-child]:mb-0"
      {...props}
    />
  ),
  ul: (props) => (
    <ul
      className="mb-4 list-disc pl-5 text-sm leading-loose md:text-base lg:text-lg"
      {...props}
    />
  ),
  ol: (props) => (
    <ol
      className="mb-4 list-decimal pl-5 text-sm leading-loose md:text-base lg:text-lg"
      {...props}
    />
  ),
  li: (props) => <li className="mb-1" {...props} />,
};
