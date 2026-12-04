/**
 * Initializes Material 3 Outlined Text Fields (floating labels, counter, validation)
 * and the Contact form submit state.
 */
export function initContactForm(onSuccess) {
    const form = document.getElementById('contact-form');
    const messageEl = document.getElementById('contact-message');
    const counterEl = document.getElementById('contact-message-count');
    const submitBtn = document.getElementById('contact-submit-btn');
    if (!form || !messageEl || !counterEl || !submitBtn) return;

    const maxLen = Number(messageEl.getAttribute('maxlength')) || 500;

    function updateCounter() {
        counterEl.textContent = `${messageEl.value.length} / ${maxLen}`;
    }

    messageEl.addEventListener('input', updateCounter);
    updateCounter();

    const fields = Array.from(form.querySelectorAll('.m3-field-group'));
    fields.forEach((group) => {
        const input = group.querySelector('.m3-field__input');
        input?.addEventListener('input', () => {
            group.classList.remove('has-error');
            const errEl = group.querySelector('.m3-field__error');
            if (errEl) errEl.textContent = '';
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;

        fields.forEach((group) => {
            const input = group.querySelector('.m3-field__input');
            const errEl = group.querySelector('.m3-field__error');
            if (!input) return;

            if (!input.checkValidity() || !input.value.trim()) {
                valid = false;
                group.classList.add('has-error');
                if (errEl) {
                    errEl.textContent = input.type === 'email'
                        ? 'Enter a valid email address'
                        : 'This field is required';
                }
            }
        });

        if (!valid) return;

        const labelEl = submitBtn.querySelector('.m3-btn__label');
        const iconEl = submitBtn.querySelector('.m3-btn__icon');
        const prevLabel = labelEl ? labelEl.textContent : 'Send message';
        submitBtn.disabled = true;
        submitBtn.setAttribute('aria-busy', 'true');
        if (labelEl) labelEl.textContent = 'Sending...';
        if (iconEl) iconEl.textContent = 'progress_activity';
        iconEl?.classList.add('is-spinning');

        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.removeAttribute('aria-busy');
            if (labelEl) labelEl.textContent = prevLabel;
            if (iconEl) iconEl.textContent = 'send';
            iconEl?.classList.remove('is-spinning');

            const name = form.querySelector('#contact-name')?.value.trim() || 'there';
            form.reset();
            updateCounter();
            onSuccess(`Thanks ${name}! Your message has been sent.`);
        }, 650);
    });
}
