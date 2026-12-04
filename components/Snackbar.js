/**
 * Material 3 Snackbar controller (auto-dismisses after 4000ms).
 */
let snackbarEl = null;
let dismissTimer = null;

export function showSnackbar(message) {
    if (!snackbarEl) {
        snackbarEl = document.createElement('div');
        snackbarEl.id = 'm3-snackbar';
        snackbarEl.className = 'm3-snackbar';
        snackbarEl.setAttribute('role', 'status');
        snackbarEl.setAttribute('aria-live', 'polite');
        snackbarEl.innerHTML = `
            <span class="material-symbols-rounded m3-snackbar__icon" aria-hidden="true">check_circle</span>
            <span class="m3-snackbar__text"></span>
        `;
        document.body.appendChild(snackbarEl);
    }

    snackbarEl.querySelector('.m3-snackbar__text').textContent = message;
    snackbarEl.classList.remove('is-open');
    void snackbarEl.offsetWidth;
    snackbarEl.classList.add('is-open');

    clearTimeout(dismissTimer);
    dismissTimer = setTimeout(() => {
        snackbarEl.classList.remove('is-open');
    }, 4000);
}
