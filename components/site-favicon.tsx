export function SiteFavicon({ href, className = "size-4" }: { href: string; className?: string }) {
  const host = new URL(href).hostname;
  const isMedium = host === "medium.com" || host.endsWith(".medium.com");
  return (
    <img
      src={isMedium ? "/medium-mark.svg" : `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=64`}
      alt=""
      loading="lazy"
      className={`${className} shrink-0 rounded-sm object-contain`}
    />
  );
}
