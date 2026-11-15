<template>
  <footer>
    <div class="container">
      <div class="footer-content d-flex justify-content-between align-items-center flex-wrap gap-3">
        <NuxtLink to="/" class="footer-brand d-none d-md-inline-flex align-items-center" aria-label="Leang Honghav Home">
          <img
            src="/images/logo.png"
            alt="Leang Honghav"
            class="footer-logo-img footer-logo-light"
          />
          <img
            src="/images/logo-white.png"
            alt="Leang Honghav"
            class="footer-logo-img footer-logo-dark"
          />
        </NuxtLink>
        <p class="copy-right mx-auto mx-md-0 mb-0">
          © 2026
          <NuxtLink to="/" class="text-decoration-none">Leang Honghav</NuxtLink>
          - All rights reserved.
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
footer {
  background-color: #ffffff;
  border-top: 1px solid #f1f2f4;
  padding: 30px 0;
  transition: all 0.3s ease;
}

.footer-logo-img {
  height: 22px;
  width: auto;
  max-width: 180px;
  object-fit: contain;
  display: block;
}

.footer-logo-dark {
  display: none !important;
}

.footer-logo-light {
  display: block !important;
}

:global(.dark) .footer-logo-dark {
  display: block !important;
}

:global(.dark) .footer-logo-light {
  display: none !important;
}

.copy-right {
  font-family: var(--ff-manrope), sans-serif;
  font-size: 14px;
  color: #6b7280;
}

.copy-right a {
  color: #0f0e0e;
  font-weight: 600;
}

:global(.dark) footer {
  background-color: #09090b;
  border-top-color: rgba(255, 255, 255, 0.08);
}

:global(.dark) .footer-content h4 {
  color: #ffffff;
}

:global(.dark) .copy-right {
  color: #9ca3af;
}

:global(.dark) .copy-right a {
  color: #ffffff;
}
</style>

