const ORDERS_KEY = "furniro_orders";

export function getOrders() {
    try {
        const orders = JSON.parse(localStorage.getItem(ORDERS_KEY));

        return Array.isArray(orders)
            ? orders.filter((order) => Array.isArray(order?.items))
            : [];
    } catch {
        return [];
    }
}

function createOrderNumber(date) {
    const day = date.toISOString().slice(0, 10).replaceAll("-", "");
    const suffix = Math.random().toString(36).slice(2, 7).toUpperCase();

    return `FR-${day}-${suffix}`;
}

/**
 * Saves an order and returns it. Newest orders come first.
 * Billing details are deliberately not stored: localStorage is not a safe
 * place for a customer's phone number or address.
 * Throws when the browser refuses the write, so the caller can keep the cart.
 */
export function createOrder({ items, subtotal, tax, total, paymentMethod }) {
    const now = new Date();

    const order = {
        number: createOrderNumber(now),
        createdAt: now.toISOString(),
        items,
        subtotal,
        tax,
        total,
        paymentMethod,
    };

    localStorage.setItem(ORDERS_KEY, JSON.stringify([order, ...getOrders()]));

    return order;
}
