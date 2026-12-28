import { escapeHtml } from "../../../utils/escapeHtml.js";
import { BUTTON, CARD, HEADING } from "../accountStyles.js";

function renderField({ name, label, value, autocomplete, required = false, className = "" }) {
    return `
        <div class="${className}">
            <label for="profile-${name}" class="mb-2 block font-medium text-ink">
                ${label}${required ? "" : ' <span class="font-normal text-muted">(optional)</span>'}
            </label>
            <input id="profile-${name}" name="${name}" type="text" value="${escapeHtml(value)}" maxlength="60"
                autocomplete="${autocomplete}" ${required ? 'required aria-describedby="profile-name-error"' : ""}
                class="h-14 w-full rounded-[10px] border border-field px-4 text-ink
                       aria-invalid:border-danger">
            ${required ? `<p id="profile-${name}-error" class="mt-2 text-sm text-danger" role="alert"></p>` : ""}
        </div>
    `;
}

export function ProfileSection({ profile }) {
    return `
        <section class="${CARD}" aria-labelledby="section-title">
            <h2 id="section-title" tabindex="-1" class="${HEADING}">My profile</h2>
            <p class="mt-2 leading-7 text-muted">
                These details stay in this browser and are not sent anywhere. Your email, phone and
                street address are never saved.
            </p>

            <form id="profile-form" novalidate class="mt-6 grid gap-5 sm:grid-cols-2">
                ${renderField({
                    name: "name",
                    label: "Full name",
                    value: profile.name,
                    autocomplete: "name",
                    required: true,
                    className: "sm:col-span-2",
                })}
                ${renderField({ name: "country", label: "Country", value: profile.country, autocomplete: "country-name" })}
                ${renderField({ name: "city", label: "City", value: profile.city, autocomplete: "address-level2" })}

                <div class="flex flex-wrap gap-3 sm:col-span-2">
                    <button type="submit" class="${BUTTON} w-full sm:w-auto">Save changes</button>
                    ${profile.name ? `
                        <button type="button" data-clear-profile
                            class="min-h-11 w-full cursor-pointer px-3 font-medium text-danger underline
                                   underline-offset-4 sm:w-auto">
                            Clear my details
                        </button>
                    ` : ""}
                </div>
            </form>
        </section>
    `;
}
