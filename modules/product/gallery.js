import { productState } from "../../state/productState.js";

export function setupGallery(product) {
    const mainImage = document.getElementById("main-image");
    const thumbnails = [...document.querySelectorAll("#thumbnails [data-image]")];

    productState.selectedImage = product.images?.[0] ?? product.image;

    if (!mainImage) return;

    thumbnails.forEach((thumbnail) => {
        thumbnail.addEventListener("click", () => {
            productState.selectedImage = thumbnail.dataset.image;
            mainImage.src = thumbnail.dataset.image;

            thumbnails.forEach((item) => {
                const isActive = item === thumbnail;

                item.classList.toggle("border-[#B88E2F]", isActive);
                item.classList.toggle("border-transparent", !isActive);
                item.toggleAttribute("aria-current", isActive);
            });
        });
    });
}
