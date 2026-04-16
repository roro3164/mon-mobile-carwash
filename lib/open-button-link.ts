/**
 * Navigation depuis les boutons : ancres internes, schémas natifs (tel/mailto/sms), ou ouverture d’URL.
 */
export function openButtonLink(
  linkUrl: string,
  openInNewTab: boolean | undefined
): void {
  if (!linkUrl || typeof window === "undefined") return;

  if (linkUrl.startsWith("#") && linkUrl.length > 1) {
    const el = document.querySelector(linkUrl);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.hash = linkUrl;
    }
    return;
  }

  if (
    linkUrl.startsWith("tel:") ||
    linkUrl.startsWith("mailto:") ||
    linkUrl.startsWith("sms:")
  ) {
    window.location.href = linkUrl;
    return;
  }

  window.open(linkUrl, openInNewTab ? "_blank" : "_self");
}
