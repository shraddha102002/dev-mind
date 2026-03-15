// ═══════════════════════════════════════════════════
// DevMind — HTML Partials (Nav + Footer)
// ═══════════════════════════════════════════════════

function renderNav() {
  return `
  <div class="cursor" id="cursor"></div>
  <div class="cursor-ring" id="cursorRing"></div>
  <nav id="navbar">
    <a href="/" class="nav-logo">DevMind</a>
    <div class="nav-links">
      <a href="/features">Features</a>
      <a href="/pricing">Pricing</a>
      <a href="/docs">Docs</a>
      <a href="/about">About</a>
      <a href="/contact">Contact</a>
      <a href="/#waitlist" class="nav-cta">Get Early Access →</a>
    </div>
    <button class="nav-mobile-btn" id="mobileBtn">☰</button>
  </nav>
  <div class="nav-mobile-menu" id="mobileMenu">
    <button class="nav-mobile-close" id="mobileClose">✕</button>
    <a href="/features">Features</a>
    <a href="/pricing">Pricing</a>
    <a href="/docs">Docs</a>
    <a href="/about">About</a>
    <a href="/contact">Contact</a>
    <a href="/#waitlist" class="btn btn-primary">Get Early Access →</a>
  </div>`;
}

function renderFooter() {
  return `
  <footer>
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <span class="footer-logo">DevMind</span>
          <p>India's AI coding agent. Built for 5.8 million Indian developers who deserve tools as good as their talent.</p>
          <div style="margin-top:20px; display:flex; gap:12px;">
            <a href="https://twitter.com" style="color:var(--text-muted); font-size:18px;" aria-label="Twitter">𝕏</a>
            <a href="https://github.com" style="color:var(--text-muted); font-size:18px;" aria-label="GitHub">⌂</a>
            <a href="https://linkedin.com" style="color:var(--text-muted); font-size:18px;" aria-label="LinkedIn">in</a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Product</h4>
          <a href="/features">Features</a>
          <a href="/pricing">Pricing</a>
          <a href="/docs">Documentation</a>
          <a href="/docs#changelog">Changelog</a>
          <a href="/docs#roadmap">Roadmap</a>
        </div>
        <div class="footer-col">
          <h4>Developers</h4>
          <a href="/docs">API Reference</a>
          <a href="/docs#vscode">VS Code Plugin</a>
          <a href="/docs#jetbrains">JetBrains Plugin</a>
          <a href="https://github.com">GitHub</a>
        </div>
        <div class="footer-col">
          <h4>Company</h4>
          <a href="/about">About</a>
          <a href="/about#blog">Blog</a>
          <a href="/about#careers">Careers</a>
          <a href="/contact">Contact</a>
          <a href="/contact#enterprise">Enterprise Sales</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2025 <span class="accent">DevMind</span>. Built in India 🇮🇳 for Indian developers.</p>
        <p>Privacy Policy · Terms of Service · Security</p>
      </div>
    </div>
  </footer>`;
}
