/* nav-shared.js — inject consistent nav + mobile menu on all pages */
(function () {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  const links = [
    { href: 'index.html',     label: 'Dashboard' },
    { href: 'library.html',   label: 'Modul'     },
    { href: 'quest.html',     label: 'Kuis'      },
    { href: 'story.html',     label: 'Story'     },
    { href: 'portfolio.html', label: 'Vault'     },
  ];

  function navHTML() {
    const desktopLinks = links.map(l => {
      const active = currentPage === l.href ? ' active' : '';
      return `<li><a href="${l.href}" class="${active}">${l.label}</a></li>`;
    }).join('');

    const mobileLinks = links.map(l => {
      const active = currentPage === l.href ? ' active' : '';
      return `<a href="${l.href}" class="${active}">${l.label}</a>`;
    }).join('');

    return `
    <nav class="site-nav" id="site-header">
      <div class="site-nav__inner">
        <a href="index.html" class="nav-logo">
          <div class="nav-logo__mark">GP</div>
          <div class="nav-logo__text">
            <span class="nav-logo__name">Generasi Pintar</span>
            <span class="nav-logo__sub">Digital Guardian</span>
          </div>
        </a>

        <ul class="nav-links">${desktopLinks}</ul>

        <div class="nav-cta">
          <a href="quest.html" class="btn btn-primary btn-sm" style="display:none" id="nav-cta-btn">Mulai Belajar</a>
          <button class="nav-toggle" id="menu-toggle" aria-label="Menu">☰</button>
        </div>
      </div>
    </nav>

    <div id="mobile-menu">
      <button class="nav-toggle" id="mobile-close" aria-label="Tutup">✕</button>
      ${mobileLinks}
      <a href="quest.html" class="btn btn-primary" style="margin-top:1rem">Mulai Belajar →</a>
    </div>
    `;
  }

  document.body.insertAdjacentHTML('afterbegin', navHTML());

  // Show nav CTA on desktop
  if (window.innerWidth >= 900 && currentPage !== 'quest.html') {
    document.getElementById('nav-cta-btn').style.display = 'inline-flex';
  }

  // Scroll effect
  window.addEventListener('scroll', () => {
    document.getElementById('site-header').classList.toggle('is-scrolled', window.scrollY > 20);
  });

  // Mobile menu
  document.getElementById('menu-toggle').addEventListener('click', () => {
    document.getElementById('mobile-menu').classList.toggle('is-open');
  });
  document.getElementById('mobile-close').addEventListener('click', () => {
    document.getElementById('mobile-menu').classList.remove('is-open');
  });
})();
