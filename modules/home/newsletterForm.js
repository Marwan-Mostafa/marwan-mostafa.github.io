import { validateEmail } from '../../utils/validateEmail.js';

export function initNewsletterForm() {
    const form = document.getElementById('newsletter-form');
    const emailInput = document.getElementById('newsletter-email');
    const messageEl = document.getElementById('newsletter-msg');

    if (!form) return;

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const email = emailInput.value;

        if (!validateEmail(email)) {
            messageEl.textContent = 'Please enter a valid email address.';
            messageEl.classList.add('text-danger');
            messageEl.classList.remove('text-success');
            return;
        }

        messageEl.textContent = 'Thanks! This is a demo store, so your email was not saved.';
        messageEl.classList.add('text-success');
        messageEl.classList.remove('text-danger');
        form.reset();
    });
}