// Validate destinations only. Never rebuild or append a tracking ID to the link.
export function isAmazonLink(input: string) {
  if (!URL.canParse(input) || /[\s\\]/.test(input)) return false;
  const url = new URL(input);
  if (url.protocol !== "https:" || url.username || url.password || url.port) return false;
  if (url.hostname === "amzn.to" || url.hostname === "a.co") {
    return /^\/(?:d\/)?[\w-]+\/?$/.test(url.pathname);
  }
  return (
    /^(?:www\.)?amazon\.(?:com|ca|com\.au|co\.uk|de|fr|it|es|in|co\.jp|com\.mx|com\.br|nl|sg|ae|sa|pl|se|com\.tr|com\.be|ie)$/.test(
      url.hostname,
    ) &&
    url.pathname.length > 1 &&
    Boolean(url.searchParams.get("tag")?.trim())
  );
}
