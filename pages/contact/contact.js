import { renderNavbar } from "../../components/Navbar.js";
import { renderFooter } from "../../components/Footer.js";
import { renderFeaturesSection } from "../../components/FeaturesSection.js";
import { ContactSection } from "../../components/contact/ContactSection.js";
import { initPageShell } from "../../modules/shell/pageShell.js";
import { showToast } from "../../components/Toast.js";
import {
    bindContactForm,
} from "../../utils/contact/contactEvents.js";

const ROOTS = {
    navbar: document.getElementById("navbar-root"),
    footer: document.getElementById("footer-root"),
    features: document.getElementById("features-root"),
    contact: document.getElementById("contact-root"),

};

function renderNavbarSection() {
    ROOTS.navbar.innerHTML = renderNavbar("contact");
}

function renderContactSection() {
    ROOTS.contact.innerHTML = ContactSection();
}

function renderFeatures() {
    ROOTS.features.innerHTML = renderFeaturesSection();
}

function renderFooterSection() {
    ROOTS.footer.innerHTML = renderFooter();
}
function renderPage() {
    renderNavbarSection();
    renderContactSection();
    renderFeatures();
    renderFooterSection();
    initPageShell();
}

function initializeContactForm() {

    const form = document.getElementById("contact-form");

    if (!form) {
        console.warn("[Contact] Contact form was not found.")
        return;
    }

    bindContactForm({ form, onSubmit: handleSuccessfulSubmit, });

}

function handleSuccessfulSubmit(_formData, form) {

    form.reset();

    showToast({
        title: "Thanks for your message",
        message: "This is a demo store, so it was not sent to anyone.",
        duration: 6000,
    });

}

function bootstrap() {
    renderPage();
    initializeContactForm();
}

bootstrap();