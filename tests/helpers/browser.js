/** The few browser features the state modules need. Import this file first. */
class MemoryStorage {
    #items = new Map();

    getItem(key) {
        return this.#items.get(key) ?? null;
    }

    setItem(key, value) {
        this.#items.set(key, String(value));
    }

    removeItem(key) {
        this.#items.delete(key);
    }

    clear() {
        this.#items.clear();
    }
}

export const storage = new MemoryStorage();

export const page = {
    dispatchEvent: () => true,
    location: { pathname: "/pages/shop/shop.html", search: "", origin: "http://localhost" },
    history: {
        pushState: (_state, _title, url) => open(url),
        replaceState: (_state, _title, url) => open(url),
    },
};

/** Pretends the visitor is at this address. */
export function open(url) {
    page.location.search = new URL(url, page.location.origin).search;
}

Object.defineProperty(globalThis, "localStorage", { value: storage, configurable: true });

globalThis.window ??= page;
