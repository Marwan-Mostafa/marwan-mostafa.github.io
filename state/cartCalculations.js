export const TAX_RATE = 0.1;


function toSafeNumber(value, fallback = 0) {
    const number = Number(value);
    return Number.isFinite(number) ? number : fallback;
}


function roundToCents(value) {
    return Math.round((value + Number.EPSILON) * 100) / 100;
}


export function getItemCount(cart = []) {
    return cart.reduce(
        (total, item) => total + Math.max(0, toSafeNumber(item?.quantity)),
        0
    );
}



export function getSubtotal(cart = []) {
    const subtotal = cart.reduce(
        (total, item) =>
            total +
            Math.max(0, toSafeNumber(item?.price)) *
            Math.max(0, toSafeNumber(item?.quantity)),
        0
    );

    return roundToCents(subtotal);
}

export function getTax(cart = []) {
    return roundToCents(getSubtotal(cart) * TAX_RATE);
}

export function getTotal(cart = []) {
    return roundToCents(getSubtotal(cart) + getTax(cart));
}
