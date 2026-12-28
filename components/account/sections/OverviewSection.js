import { getSectionUrl } from "../../../state/accountState.js";
import { escapeHtml } from "../../../utils/escapeHtml.js";
import { formatPrice } from "../../../utils/formatPrice.js";
import { CARD, HEADING, TEXT_LINK } from "../accountStyles.js";
import { AccountEmpty } from "../AccountEmpty.js";
import { formatItemCount, formatOrderDate } from "../orderDetails.js";

const MAX_PHOTOS = 4;

function renderStat({ label, count, icon, href, section }) {
    return `
        <li>
            <a href="${href}" ${section ? `data-section="${section}"` : ""}
                class="flex h-full flex-col items-center gap-2 rounded-[20px] bg-[#FCF8F3] px-2 py-4 text-center
                       transition-colors hover:bg-[#FFF3E3] sm:flex-row sm:gap-4 sm:p-5 sm:text-left">
                <i class="${icon} text-xl text-[#8A6A1F] sm:text-2xl" aria-hidden="true"></i>
                <span>
                    <span class="block text-2xl font-semibold text-[#3A3A3A]">${count}</span>
                    <span class="block text-sm text-[#666666]">${label}</span>
                </span>
            </a>
        </li>
    `;
}

function renderPhotos(items) {
    const hidden = items.length - MAX_PHOTOS;

    return `
        <ul class="flex flex-wrap gap-3">
            ${items.slice(0, MAX_PHOTOS).map(({ id, name, image }) => `
                <li>
                    <a href="/pages/singleProduct/singleProduct.html?id=${encodeURIComponent(id)}" class="block rounded-lg">
                        <img src="${escapeHtml(image)}" alt="${escapeHtml(name)}"
                            class="size-16 rounded-lg object-cover sm:size-20">
                    </a>
                </li>
            `).join("")}
            ${hidden > 0 ? `
                <li class="flex size-16 items-center justify-center rounded-lg bg-[#FCF8F3] text-[#666666] sm:size-20">
                    +${hidden}<span class="sr-only"> more</span>
                </li>
            ` : ""}
        </ul>
    `;
}

function renderPanel({ title, section, linkLabel, body }) {
    return `
        <section class="${CARD}" aria-labelledby="overview-${section}">
            <div class="mb-4 flex flex-wrap items-center justify-between gap-x-4">
                <h3 id="overview-${section}" class="text-xl font-semibold text-[#3A3A3A]">${title}</h3>
                <a href="${getSectionUrl(section)}" data-section="${section}" class="${TEXT_LINK}">${linkLabel}</a>
            </div>
            ${body}
        </section>
    `;
}

function renderLatestOrder(order) {
    return renderPanel({
        title: "Latest order",
        section: "orders",
        linkLabel: "View orders",
        body: `
            <div class="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p>
                    <span class="block font-medium text-[#3A3A3A]">${escapeHtml(order.number)}</span>
                    <span class="text-sm text-[#666666]">${formatOrderDate(order)} · ${formatItemCount(order)}</span>
                </p>
                <p class="font-semibold text-[#3A3A3A]">${formatPrice(order.total)}</p>
            </div>
            ${renderPhotos(order.items)}
        `,
    });
}

export function OverviewSection({ profile, orders, wishlist, cartCount }) {
    const [latestOrder] = orders;
    const firstName = profile.name.split(" ")[0];

    const stats = [
        { label: "Orders", count: orders.length, icon: "fa-solid fa-box", section: "orders" },
        { label: "Wishlist", count: wishlist.length, icon: "fa-regular fa-heart", section: "wishlist" },
        { label: "In cart", count: cartCount, icon: "fa-solid fa-cart-shopping", href: "/pages/cart/cart.html" },
    ];

    return `
        <div class="flex flex-col gap-6">
            <section class="${CARD}" aria-labelledby="section-title">
                <h2 id="section-title" tabindex="-1" class="${HEADING} break-words">
                    ${firstName ? `Welcome back, ${escapeHtml(firstName)}` : "Welcome"}
                </h2>
                <p class="mt-2 leading-7 text-[#666666]">
                    ${firstName
                        ? "Here is what is happening with your orders and saved products."
                        : `Your orders and saved products are kept on this device.
                           <a href="${getSectionUrl("profile")}" data-section="profile"
                               class="font-medium text-[#8A6A1F] underline underline-offset-4">Add your name</a>`}
                </p>
                <ul class="mt-6 grid grid-cols-3 gap-2 sm:gap-4">
                    ${stats.map((stat) => renderStat({ href: getSectionUrl(stat.section), ...stat })).join("")}
                </ul>
            </section>

            ${latestOrder ? renderLatestOrder(latestOrder) : ""}

            ${wishlist.length ? renderPanel({
                title: "From your wishlist",
                section: "wishlist",
                linkLabel: "View wishlist",
                body: renderPhotos(wishlist),
            }) : ""}

            ${!latestOrder && !wishlist.length ? `
                <section class="${CARD}">
                    ${AccountEmpty({
                        icon: "fa-solid fa-couch",
                        title: "Nothing here yet",
                        text: "Products you save and orders you place will show up here.",
                    })}
                </section>
            ` : ""}
        </div>
    `;
}
