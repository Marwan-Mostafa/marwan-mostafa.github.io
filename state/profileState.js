const PROFILE_KEY = "furniro_profile";
const MAX_LENGTH = 60;

/**
 * The only details that are saved. Email, phone and street address are left
 * out on purpose: localStorage is not a safe place for them.
 */
const FIELDS = ["name", "country", "city"];

function clean(value) {
    return typeof value === "string"
        ? value.replace(/\s+/g, " ").trim().slice(0, MAX_LENGTH)
        : "";
}

function pickFields(source) {
    return Object.fromEntries(FIELDS.map((field) => [field, clean(source?.[field])]));
}

export function getProfile() {
    try {
        return pickFields(JSON.parse(localStorage.getItem(PROFILE_KEY)));
    } catch {
        return pickFields(null);
    }
}

/** Throws when the browser refuses the write, so the page can say so. */
export function saveProfile(details) {
    const profile = pickFields(details);

    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));

    return profile;
}

export function clearProfile() {
    localStorage.removeItem(PROFILE_KEY);
}

/** Up to two initials, or an empty string for a guest. */
export function getInitials(name) {
    const words = clean(name).split(" ").filter(Boolean);
    const picked = words.length > 1 ? [words[0], words.at(-1)] : words;

    return picked.map((word) => [...word][0].toLocaleUpperCase()).join("");
}
