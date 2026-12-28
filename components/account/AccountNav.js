import { SECTIONS, getSectionUrl } from "../../state/accountState.js";
import { getInitials } from "../../state/profileState.js";
import { escapeHtml } from "../../utils/escapeHtml.js";

const ITEM = `flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-xs transition-colors
    sm:text-sm lg:min-h-12 lg:flex-row lg:justify-start lg:gap-4 lg:px-4 lg:text-base`;

const ACTIVE = "bg-[#FFF3E3] font-semibold text-[#7A5C17]";
const INACTIVE = "text-[#666666] hover:bg-[#FCF8F3] hover:text-[#7A5C17]";

function renderAvatar(name) {
    return `
        <span class="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#FFF3E3]
                     font-semibold text-[#7A5C17]" aria-hidden="true">
            ${escapeHtml(getInitials(name)) || '<i class="fa-regular fa-user"></i>'}
        </span>
    `;
}

function renderItem({ id, label, icon }, activeSection) {
    const isActive = id === activeSection;

    return `
        <li>
            <a href="${getSectionUrl(id)}" data-section="${id}" ${isActive ? 'aria-current="page"' : ""}
                class="${ITEM} ${isActive ? ACTIVE : INACTIVE}">
                <i class="${icon} w-5 text-center text-lg" aria-hidden="true"></i>
                ${label}
            </a>
        </li>
    `;
}

/** A row of four on phones and tablets, a side menu from 1024px. */
export function AccountNav({ activeSection, profile }) {
    return `
        <div class="rounded-[20px] border border-[#EDEDED] bg-white p-2 shadow-sm lg:p-6">
            <div class="mb-6 hidden items-center gap-4 border-b border-[#F0F0F0] pb-6 lg:flex">
                ${renderAvatar(profile.name)}
                <p class="min-w-0">
                    <span class="block truncate font-semibold text-[#3A3A3A]">${escapeHtml(profile.name || "Guest")}</span>
                    <span class="block text-sm text-[#666666]">${profile.name ? "Saved on this device" : "No details saved yet"}</span>
                </p>
            </div>

            <nav aria-label="Account">
                <ul class="grid grid-cols-4 gap-1 lg:grid-cols-1 lg:gap-2">
                    ${SECTIONS.map((section) => renderItem(section, activeSection)).join("")}
                </ul>
            </nav>
        </div>
    `;
}
