// ===== SHARED COMPONENTS =====
(function() {
  const NAV_LINKS = `
    <li><a href="index.html" class="active">Home</a>
      <ul class="dropdown">
        <li><a href="index.html">Homepage 1</a></li>
        <li><a href="index-2.html">Homepage 2</a></li>
        <li><a href="index-3.html">Homepage 3</a></li>
      </ul>
    </li>
    <li><a href="page-about.html">About Me</a>
      <ul class="dropdown">
        <li><a href="page-about.html">About</a></li>
        <li><a href="page-author.html">Author Posts</a></li>
        <li><a href="page-portfolio.html">Portfolio</a></li>
      </ul>
    </li>
    <li><a href="blog-archive.html">Blog</a>
      <ul class="dropdown">
        <li><a href="blog-archive.html">Blog Category 1</a></li>
        <li><a href="blog-archive-2.html">Blog Category 2</a></li>
        <li><a href="blog-archive-3.html">Blog Category 3</a></li>
      </ul>
    </li>
    <li><a href="single-sidebar.html">Single Post</a>
      <ul class="dropdown">
        <li><a href="single-sidebar.html">Blog Single 1</a></li>
        <li><a href="single-no-sidebar.html">Blog Single 2</a></li>
        <li><a href="single-center.html">Blog Single 3</a></li>
      </ul>
    </li>
    <li><a href="page-portfolio.html">Portfolio</a>
      <ul class="dropdown">
        <li><a href="page-portfolio.html">My Portfolio</a></li>
        <li><a href="page-portfolio-2.html">Portfolio 2</a></li>
        <li><a href="portfolio-details.html">Portfolio Details</a></li>
      </ul>
    </li>
    <li><a href="#">Pages</a>
      <ul class="dropdown">
        <li><a href="page-contact.html">Contact</a></li>
        <li><a href="page-search.html">Search Results</a></li>
        <li><a href="page-login.html">Login</a></li>
        <li><a href="page-signup.html">Signup</a></li>
        <li><a href="page-404.html">404 Page</a></li>
      </ul>
    </li>
    <li><a href="page-contact.html">Contact</a></li>
  `;

  const MOBILE_NAV_LINKS = `
    <a href="index.html">Home</a>
    <a href="index-2.html">Homepage 2</a>
    <a href="index-3.html">Homepage 3</a>
    <a href="page-about.html">About Me</a>
    <a href="page-portfolio.html">Portfolio</a>
    <a href="blog-archive.html">Blog</a>
    <a href="blog-archive-2.html">Blog Category 2</a>
    <a href="single-sidebar.html">Single Post</a>
    <a href="page-contact.html">Contact</a>
    <a href="page-login.html">Login</a>
    <a href="page-signup.html">Signup</a>
    <a href="page-search.html">Search</a>
    <a href="page-404.html">404</a>
  `;

  function injectHeader() {
    const ph = document.getElementById('header-placeholder');
    if (!ph) return;
    ph.innerHTML = `
      <header class="site-header">
        <a href="index.html" class="logo">Gen<span>Z</span></a>
        <nav>
          <ul class="main-nav">${NAV_LINKS}</ul>
        </nav>
        <div class="header-right">
          <button class="search-btn" id="searchBtn" aria-label="Search">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </button>
          <button class="theme-btn" id="themeBtn" aria-label="Toggle theme"></button>
          <a href="page-signup.html" class="subscribe-btn">Subscribe</a>
          <button class="hamburger" id="hamburger" aria-label="Menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>
      <nav class="mobile-nav" id="mobileNav">
        <button class="mobile-nav-close" id="mobileClose">&times;</button>
        ${MOBILE_NAV_LINKS}
      </nav>
      <div class="search-overlay" id="searchOverlay">
        <button class="search-close" id="searchClose">&times;</button>
        <p style="font-family:var(--mono);font-size:11px;letter-spacing:.15em;text-transform:uppercase;color:var(--text3);margin-bottom:20px;">Search Articles</p>
        <form>
          <input type="text" placeholder="Type to search…" />
          <button type="submit">
            <svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </button>
        </form>
      </div>
    `;
  }

  function injectFooter() {
    const ph = document.getElementById('footer-placeholder');
    if (!ph) return;
    ph.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a href="index.html" class="logo">Gen<span>Z</span></a>
              <p>A personal blog exploring travel, design, lifestyle, and everything that makes life interesting. New stories every week.</p>
              <div class="social-links" style="margin-top:20px">
                <a href="#" title="Twitter">𝕏</a>
                <a href="#" title="Instagram">◎</a>
                <a href="#" title="LinkedIn">in</a>
                <a href="#" title="RSS">⌘</a>
              </div>
            </div>
            <div>
              <div class="footer-col-title">Categories</div>
              <div class="footer-links">
                <a href="blog-archive.html">Travel</a>
                <a href="blog-archive.html">Design</a>
                <a href="blog-archive.html">Lifestyle</a>
                <a href="blog-archive.html">Technology</a>
                <a href="blog-archive.html">Culture</a>
                <a href="blog-archive.html">Food</a>
              </div>
            </div>
            <div>
              <div class="footer-col-title">Newsletter</div>
              <p style="font-size:13px;color:var(--text2);margin-bottom:12px">Get the latest stories straight to your inbox.</p>
              <form class="footer-newsletter">
                <input type="email" placeholder="Your email…">
                <button type="submit">Go</button>
              </form>
              <div style="margin-top:20px">
                <div class="footer-col-title">Quick Links</div>
                <div class="footer-links">
                  <a href="page-about.html">About Me</a>
                  <a href="page-portfolio.html">Portfolio</a>
                  <a href="page-contact.html">Contact</a>
                </div>
              </div>
            </div>
          </div>
          <div class="footer-bottom">
            <p class="footer-copy">© 2024 GenZ Blog. Made with ♥</p>
            <div style="display:flex;gap:20px">
              <a href="#" style="font-size:12px;color:var(--text3)">Privacy</a>
              <a href="#" style="font-size:12px;color:var(--text3)">Terms</a>
              <a href="page-sitemap.html" style="font-size:12px;color:var(--text3)">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  document.addEventListener('DOMContentLoaded', () => {
    injectHeader();
    injectFooter();
  });
})();
