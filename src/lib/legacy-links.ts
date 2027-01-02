/**
 * Page addresses used to look like "/#/about". Links shared back then must keep
 * working, so this turns one into today's "/about" before the router starts.
 */
export const upgradeHashLink = (): void => {
  const { hash, search } = window.location;
  if (!hash.startsWith("#/")) return;
  const path = hash.replace(/^#\/+/, "");
  const query = path.includes("?") ? "" : search;
  window.history.replaceState(null, "", `${import.meta.env.BASE_URL}${path}${query}`);
};
