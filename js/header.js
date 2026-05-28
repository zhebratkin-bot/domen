// ============================================
// CENTRALIZED HEADER CONFIG
// Edit navItems here to update ALL pages at once
// ============================================

const headerConfig = {
    logo: {
        text: '🎰 Crypto Casinos EU'
    },
    navItems: [
        { label: 'Home',                 href: 'index.html' },
        { label: 'Reviews',              href: 'reviews/index.html' },
        { label: 'About Us',             href: 'about-us/index.html' },
        { label: 'Responsible Gambling', href: 'responsible-gambling/index.html' }
    ]
};

// ============================================
// AUTO-RENDER — do not edit below this line
// ============================================

(function () {
    /**
     * Detects how many directory levels deep the current page is
     * relative to the site root, based on the script tag src path.
     * Works both on file:// and http:// origins.
     */
    function getBasePath() {
        // Find this script tag
        const scripts = document.querySelectorAll('script[src]');
        let depth = 0;
        scripts.forEach(function (script) {
            const src = script.getAttribute('src');
            // Count "../" occurrences in the src path
            const matches = src.match(/\.\.\//g);
            if (matches) {
                depth = Math.max(depth, matches.length);
            }
        });
        return '../'.repeat(depth);
    }

    function renderHeader() {
        const placeholder = document.getElementById('site-header');
        if (!placeholder) return;

        const base = getBasePath();

        // Build nav links HTML
        const navLinksHTML = headerConfig.navItems.map(function (item) {
            return '<a href="' + base + item.href + '" class="header__nav-link">' + item.label + '</a>';
        }).join('\n                ');

        placeholder.innerHTML = `
<header class="header">
    <div class="container header__container">
        <a href="${base}index.html" class="header__logo">
            ${headerConfig.logo.text}
        </a>
        <nav class="header__nav">
                ${navLinksHTML}
        </nav>
        <button class="header__mobile-toggle" aria-label="Toggle menu">☰</button>
    </div>
</header>`;
    }

    // Run immediately if DOM is ready, otherwise wait
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', renderHeader);
    } else {
        renderHeader();
    }
})();
