import { isArabic } from "../../state/languageState.js";

const FORWARD = isArabic() ? -1 : 1;
const KEY_STEPS = { ArrowRight: FORWARD, ArrowLeft: -FORWARD };

/** Clicks and the arrow keys both move between the product tabs. */
export function setupTabs() {
    const tabList = document.getElementById("tabs");

    if (!tabList) return;

    const tabs = [...tabList.querySelectorAll(".tab-btn")];

    function select(selected) {
        tabs.forEach((tab) => {
            const isSelected = tab === selected;

            tab.classList.toggle("active", isSelected);
            tab.setAttribute("aria-selected", String(isSelected));
            tab.tabIndex = isSelected ? 0 : -1;

            document
                .getElementById(`tab-${tab.dataset.tab}`)
                ?.classList.toggle("hidden", !isSelected);
        });
    }

    tabList.addEventListener("click", (event) => {
        const tab = event.target.closest(".tab-btn");

        if (tab) select(tab);
    });

    tabList.addEventListener("keydown", (event) => {
        const step = KEY_STEPS[event.key];

        if (!step) return;

        event.preventDefault();

        const current = tabs.indexOf(document.activeElement);
        const next = tabs[(current + step + tabs.length) % tabs.length];

        select(next);
        next.focus();
    });
}
