/** Shows a count on a navbar icon and includes it in the link's accessible name. */
export function setNavbarBadge(badgeId, label, count) {
    const badge = document.getElementById(badgeId);

    if (!badge) return;

    badge.textContent = count > 99 ? "99+" : String(count);
    badge.classList.toggle("hidden", count === 0);
    badge.classList.toggle("flex", count > 0);

    const itemLabel = count === 1 ? "item" : "items";

    badge.closest("a")?.setAttribute(
        "aria-label",
        count > 0 ? `${label}, ${count} ${itemLabel}` : label
    );
}
