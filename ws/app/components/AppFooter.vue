<template>
  <footer class="bg-white dark:bg-[#09090b] border-t border-[#f1f2f4] dark:border-white/8 py-[30px] transition-all duration-300">
    <div class="mx-auto w-full px-3 sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] min-[1400px]:max-w-[1320px]">
      <div class="flex justify-between items-center flex-wrap gap-3">
        <NuxtLink to="/" class="hidden md:inline-flex items-center" aria-label="Leang Honghav Home">
          <img
            src="/images/logo.png"
            alt="Leang Honghav"
            class="block dark:hidden h-[22px] w-auto max-w-[180px] object-contain"
          />
          <img
            src="/images/logo-white.png"
            alt="Leang Honghav"
            class="hidden dark:block h-[22px] w-auto max-w-[180px] object-contain"
          />
        </NuxtLink>
        <p class="font-[var(--ff-manrope)] text-[14px] text-[#6b7280] dark:text-[#9ca3af] mx-auto md:mx-0 mb-0">
          © 2026
          <NuxtLink to="/" class="text-[#0f0e0e] dark:text-white font-semibold hover:text-[#e76f2b] dark:hover:text-[#feb83c] transition-colors">
            Leang Honghav
          </NuxtLink>
          - All rights reserved.
        </p>
      </div>
    </div>
  </footer>
</template>
