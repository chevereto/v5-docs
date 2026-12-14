---
title: Home
layout: home

hero:
  name: Chevereto
  text: Your media, your server, <span class="hand-underline">your rules</span>
  tagline: Mature, robust self-hosted image & video sharing platform. Build and run a media-sharing website on your own terms. No platform restrictions, no shutdowns.
  image:
    src: /logo.svg
    alt: Chevereto
  actions:
    - theme: brand
      text: Get started
      link: /introduction/get-started/welcome
    - theme: alt
      text: Try Cloud
      link: https://cloud.chevereto.com

features:
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>'
    title: Install anywhere
    details: Minimal system requirements. Run it on Docker, a VPS, cPanel or Plesk. It runs on any server.
    link: /application/installing/installation
    linkText: Installation docs
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>'
    title: Stay up to date
    details: Keep your installation fresh with the latest features and fixes in a few steps.
    link: /application/installing/updating
    linkText: Updating guide
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m16 12-4-4-4 4"/><path d="M12 16V8"/></svg>'
    title: Upgrade to V5
    details: Coming from Chevereto V4 or V3? Move to the latest version and see what changed.
    link: /application/installing/upgrading
    linkText: Upgrading guide
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/></svg>'
    title: Configure
    details: Tune system settings with environment variables or the app/env.php file.
    link: /application/configuration/configuring
    linkText: Configuration docs
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>'
    title: Make it yours
    details: Customize themes, routes and languages to match your brand and audience.
    link: /developer/customization/theme
    linkText: Customization
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/></svg>'
    title: API
    details: Upload files and manage tenants programmatically with the Chevereto API.
    link: /api/
    linkText: API
---

<div class="home-showcase">

![Chevereto screen](./src/screens/user-listing-selected_blanco.avif){.light-only}
![Chevereto screen](./src/screens/user-listing-selected_dark.avif){.dark-only}

</div>

<section class="home-guides">
<div class="home-guides-intro">
<p class="home-guides-eyebrow">Reference</p>
<p class="home-guides-heading">Under the hood</p>
<p class="home-guides-lead">Technical reference for the command line, encryption, error handling and security.</p>
<p class="home-guides-lead">Need something tailored? We build custom features, integrations and themes, and we can take care of your installation for you.</p>
<div class="home-guides-actions">
<a class="home-guides-btn home-guides-btn--brand" href="https://chevereto.com/contact">Get customizations</a>
<a class="home-guides-btn" href="https://chevereto.com/panel/support">Extra support</a>
</div>
</div>
<div class="home-guides-list">
<a class="home-guide" href="/application/reference/cli">
<span class="home-guide-text">
<span class="home-guide-title">CLI</span>
<span class="home-guide-details">Run application tasks from the command line, including multi-tenant mode.</span>
</span>
<svg class="home-guide-arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
</a>
<a class="home-guide" href="/application/reference/encryption">
<span class="home-guide-text">
<span class="home-guide-title">Encryption</span>
<span class="home-guide-details">How secrets and sensitive data are encrypted in the database with ChaCha20.</span>
</span>
<svg class="home-guide-arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
</a>
<a class="home-guide" href="/application/reference/errors">
<span class="home-guide-text">
<span class="home-guide-title">Errors</span>
<span class="home-guide-details">Tell Chevereto errors from server issues and trace them by incident id.</span>
</span>
<svg class="home-guide-arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
</a>
<a class="home-guide" href="/application/reference/security">
<span class="home-guide-text">
<span class="home-guide-title">Security</span>
<span class="home-guide-details">Checklist to keep your installation and server hardened.</span>
</span>
<svg class="home-guide-arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
</a>
</div>
</section>

<div class="home-cards">

<div class="home-card home-card--cloud">

### <svg class="home-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg> Chevereto Cloud

Don't want to manage servers? [Chevereto Cloud](https://cloud.chevereto.com) handles the infrastructure for you, so you can enjoy Chevereto without any technical overhead.

<a href="https://cloud.chevereto.com"><img src="./src/products/cloud/social-preview.png" alt="Chevereto Cloud"></a>

</div>

<div class="home-card">

### <svg class="home-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/></svg> Troubleshooting

Got a `Something went wrong` message? Don't panic and check our [Troubleshooting](application/reference/errors.md#something-went-wrong) guide.

### <svg class="home-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg> Support

Go to [chevereto.com/support](https://chevereto.com/support).

### <svg class="home-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/></svg> What's new in 5.0

Pachuco brings a new JSON API, roles and permissions, libvips, JPEG XL and a refreshed interface. See the [5.0 changelog](introduction/changelog/5.0.md) or the [release notes](https://releases.chevereto.com/5.X/).

</div>

</div>
