// ──────────────────────────────────────────────
//  Le Port — Réservation
//
//  Pour activer la réservation en ligne plus tard :
//  renseignez simplement RESERVATION_URL ci-dessous
//  (lien Tableo, TheFork, Zenchef, etc.).
//  - Si l'URL est vide  → fenêtre « bientôt disponible » + téléphone.
//  - Si l'URL est définie → la réservation s'ouvre dans une fenêtre intégrée.
// ──────────────────────────────────────────────
// Filet de sécurité — révélations au scroll.
// Les animations (clip-path, opacité…) reposent sur des TRANSITIONS qui ne progressent
// que si l'onglet peint. En arrière-plan / rendu gelé, une transition resterait bloquée
// sur l'état masqué. On force alors l'état final SANS transition (classe html.reveal-now),
// pour qu'aucune image ni aucun texte ne reste jamais invisible.
(function () {
    const forceShow = () => document.documentElement.classList.add('reveal-now');
    if (!('IntersectionObserver' in window) || document.visibilityState !== 'visible') {
        forceShow();
    }
    document.addEventListener('visibilitychange', function () {
        if (document.visibilityState !== 'visible') forceShow();
    });
    setTimeout(function () {
        if (document.documentElement.classList.contains('reveal-now')) return;
        var els = document.querySelectorAll('.reveal, .img-reveal, .fade-up, .mask-reveal');
        for (var i = 0; i < els.length; i++) {
            var r = els[i].getBoundingClientRect();
            if (r.top < window.innerHeight * 0.9 && r.bottom > 0) {
                if (!els[i].classList.contains('visible')) forceShow();
                return;
            }
        }
    }, 900);
})();

// Masque le bouton flottant « Réserver » quand le pied de page est visible.
(function () {
    const fab = document.querySelector('.reserve-fab');
    const footer = document.querySelector('.footer');
    if (!fab || !footer || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { fab.classList.toggle('fab-hidden', e.isIntersecting); });
    }, { rootMargin: '0px 0px -60px 0px' }).observe(footer);
})();

(function () {
    const RESERVATION_URL = ''; // ← coller ici le lien de la plateforme le moment venu
    const PHONE_DISPLAY = '02 51 32 07 52';
    const PHONE_TEL = '+33251320752';

    const modal = document.createElement('div');
    modal.className = 'reservation-modal';
    modal.setAttribute('aria-hidden', 'true');
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-label', 'Réserver une table');

    if (RESERVATION_URL) {
        modal.innerHTML = `
            <div class="reservation-modal-card iframe-mode" role="document">
                <button class="reservation-modal-close" aria-label="Fermer">✕</button>
                <div class="reservation-modal-iframe-wrap"></div>
            </div>`;
    } else {
        modal.innerHTML = `
            <div class="reservation-modal-card" role="document">
                <button class="reservation-modal-close" aria-label="Fermer">✕</button>
                <span class="wordmark"><span class="wm-top">Restaurant</span><span class="wm-main">Le Port</span><span class="wm-sub">Depuis 1938</span></span>
                <h2 class="reservation-modal-title">Réserver une table</h2>
                <p class="reservation-modal-text">
                    La réservation en ligne arrive très bientôt.<br>
                    En attendant, appelez-nous : on garde votre table face au chenal.
                </p>
                <a class="reservation-modal-phone" href="tel:${PHONE_TEL}">${PHONE_DISPLAY}</a>
                <div><a class="btn" href="tel:${PHONE_TEL}">Appeler le restaurant</a></div>
            </div>`;
    }
    document.body.appendChild(modal);

    const closeBtn = modal.querySelector('.reservation-modal-close');
    let iframeLoaded = false;

    function openModal() {
        if (RESERVATION_URL && !iframeLoaded) {
            const wrap = modal.querySelector('.reservation-modal-iframe-wrap');
            const iframe = document.createElement('iframe');
            iframe.src = RESERVATION_URL;
            iframe.setAttribute('title', 'Réservation Le Port');
            iframe.setAttribute('referrerpolicy', 'unsafe-url');
            wrap.appendChild(iframe);
            iframeLoaded = true;
        }
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }
    function closeModal() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });

    function attachHandlers() {
        const triggers = document.querySelectorAll('a[data-reserve], a.btn-reserve, a[href="#reserver"]');
        triggers.forEach(link => {
            if (link.dataset.reserveAttached) return;
            link.dataset.reserveAttached = '1';
            link.addEventListener('click', (e) => { e.preventDefault(); openModal(); });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', attachHandlers);
    } else {
        attachHandlers();
    }
})();
