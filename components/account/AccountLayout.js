/** The menu and the content are separate, so changing section keeps the focus in the menu. */
export function AccountLayout() {
    return `
        <div class="grid items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-8">
            <div id="account-nav" class="lg:sticky lg:top-[112px]"></div>
            <div id="account-content" class="min-w-0"></div>
        </div>
    `;
}
