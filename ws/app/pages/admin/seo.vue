<template>
  <div>
    <!-- Header -->
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div>
        <h1 class="font-[var(--ff-syne)] font-extrabold text-[1.8rem] mb-1">SEO &amp; Metadata Manager</h1>
        <p class="text-[#6b7280] dark:text-[#9ca3af] mb-0 text-[0.85rem]">
          Optimize search engine visibility, OpenGraph social previews, structured JSON-LD schemas, and robots indexing per page.
        </p>
      </div>

      <div class="flex items-center gap-2">
        <button
          type="button"
          class="bg-white dark:bg-[#1f2937] text-[#111827] dark:text-[#f9fafb] font-bold text-[0.875rem] px-[18px] py-[9px] rounded-[10px] inline-flex items-center gap-2 border border-[#e5e7eb] dark:border-[#374151] cursor-pointer transition-all duration-200 hover:border-[#e76f2b] disabled:opacity-60"
          :disabled="isLoading"
          title="Refresh SEO data from server"
          @click="loadSeoData"
        >
          <i :class="['bi bi-arrow-clockwise inline-block', { 'animate-spin': isLoading }]"></i>
          <span>Sync</span>
        </button>

        <button
          type="button"
          class="bg-[#e76f2b] hover:bg-[#d25a17] hover:-translate-y-px text-white font-bold text-[0.875rem] px-5 py-2.5 rounded-[10px] inline-flex items-center gap-2 border-0 shadow-[0_4px_14px_rgba(231,111,43,0.25)] cursor-pointer transition-all duration-200"
          @click="openAddModal"
        >
          <i class="bi bi-plus-circle"></i>
          <span>Add Page SEO</span>
        </button>
      </div>
    </div>

    <!-- Quick Stats Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
      <div>
        <div class="bg-white dark:bg-[#141419] border border-[#e5e7eb] dark:border-[#262630] dark:text-[#f1f1f5] p-3.5 rounded-2xl flex items-center gap-3">
          <div class="w-12 h-12 rounded-xl flex items-center justify-center bg-[#e76f2b]/12 text-[#e76f2b]">
            <i class="bi bi-file-earmark-code text-2xl"></i>
          </div>
          <div>
            <div class="text-2xl font-bold">{{ seoList.length }}</div>
            <div class="text-[#6b7280] dark:text-[#9ca3af] text-[0.75rem] uppercase font-semibold">Configured Pages</div>
          </div>
        </div>
      </div>

      <div>
        <div class="bg-white dark:bg-[#141419] border border-[#e5e7eb] dark:border-[#262630] dark:text-[#f1f1f5] p-3.5 rounded-2xl flex items-center gap-3">
          <div class="w-12 h-12 rounded-xl flex items-center justify-center bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
            <i class="bi bi-check-circle-fill text-2xl"></i>
          </div>
          <div>
            <div class="text-2xl font-bold">{{ activeCount }}</div>
            <div class="text-[#6b7280] dark:text-[#9ca3af] text-[0.75rem] uppercase font-semibold">Active &amp; Indexed</div>
          </div>
        </div>
      </div>

      <div>
        <div class="bg-white dark:bg-[#141419] border border-[#e5e7eb] dark:border-[#262630] dark:text-[#f1f1f5] p-3.5 rounded-2xl flex items-center gap-3">
          <div class="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-500/12 text-blue-600 dark:text-blue-400">
            <i class="bi bi-share-fill text-2xl"></i>
          </div>
          <div>
            <div class="text-2xl font-bold">{{ socialCardsCount }}</div>
            <div class="text-[#6b7280] dark:text-[#9ca3af] text-[0.75rem] uppercase font-semibold">With Social Share Cards</div>
          </div>
        </div>
      </div>

      <div>
        <div class="bg-white dark:bg-[#141419] border border-[#e5e7eb] dark:border-[#262630] dark:text-[#f1f1f5] p-3.5 rounded-2xl flex items-center gap-3">
          <div class="w-12 h-12 rounded-xl flex items-center justify-center bg-cyan-500/12 text-cyan-600 dark:text-cyan-400">
            <i class="bi bi-diagram-3-fill text-2xl"></i>
          </div>
          <div>
            <div class="text-2xl font-bold">{{ structuredDataCount }}</div>
            <div class="text-[#6b7280] dark:text-[#9ca3af] text-[0.75rem] uppercase font-semibold">Rich JSON-LD Schemas</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Search & Filter Bar -->
    <div class="bg-white dark:bg-[#141419] border border-[#e5e7eb] dark:border-[#262630] p-3 rounded-2xl mb-6 flex flex-wrap items-center justify-between gap-4">
      <div class="relative flex-1 max-w-[380px]">
        <i class="bi bi-search absolute top-1/2 left-4 -translate-y-1/2 text-[#6b7280]"></i>
        <input
          v-model="searchQuery"
          type="text"
          class="w-full rounded-full pl-11 pr-4 py-2.5 bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
          placeholder="Search page slug or title tag..."
        />
      </div>

      <div class="flex items-center gap-2">
        <span class="text-[0.75rem] text-[#6b7280] dark:text-[#9ca3af] font-bold uppercase">Filter:</span>
        <button
          v-for="filter in ['all', 'active', 'inactive']"
          :key="filter"
          type="button"
          :class="[
            'rounded-full px-3 py-1 text-[0.75rem] capitalize border cursor-pointer transition-all duration-200',
            activeFilter === filter
              ? 'bg-[#e76f2b] border-[#e76f2b] text-white'
              : 'bg-transparent border-[#e5e7eb] dark:border-[#374151] text-[#6b7280] dark:text-[#9ca3af]'
          ]"
          @click="activeFilter = filter"
        >
          {{ filter }}
        </button>
      </div>
    </div>

    <!-- SEO Pages Cards Grid -->
    <div v-if="filteredSeoList.length > 0" class="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <div
        v-for="item in filteredSeoList"
        :key="item.id"
      >
        <div class="bg-white dark:bg-[#141419] border border-[#e5e7eb] dark:border-[#262630] dark:text-[#f1f1f5] transition-all duration-200 hover:border-[#e76f2b] hover:shadow-[0_8px_24px_rgba(0,0,0,0.04)] dark:hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)] p-6 rounded-2xl h-full flex flex-col justify-between">
          <div>
            <!-- Top Badges & Page Slug -->
            <div class="flex items-center justify-between mb-4">
              <div class="flex items-center gap-2">
                <span class="font-mono bg-[#f3f4f6] dark:bg-[#1f2937] text-[#111827] dark:text-[#f9fafb] px-2.5 py-1 rounded-md font-bold text-[0.825rem]">
                  <i class="bi bi-globe mr-1"></i>
                  /{{ item.page === 'home' ? '' : item.page }}
                </span>
                <span v-if="item.page === 'home'" class="bg-[#f59e0b]/15 text-[#b45309] dark:text-[#fbbf24] px-2.5 py-1 rounded-full text-[0.75rem] font-bold">
                  Primary Home
                </span>
              </div>

              <!-- Status Toggle Pill -->
              <button
                type="button"
                :class="[
                  'rounded-full px-3 py-1 text-[0.75rem] font-bold border-0 cursor-pointer transition-all duration-200',
                  item.isActive
                    ? 'bg-[#10b981]/12 text-[#059669]'
                    : 'bg-[#9ca3af]/15 text-[#6b7280]'
                ]"
                :title="item.isActive ? 'Click to deactivate' : 'Click to activate'"
                @click="toggleActiveStatus(item)"
              >
                <i :class="item.isActive ? 'bi bi-check-circle-fill mr-1' : 'bi bi-pause-circle mr-1'"></i>
                {{ item.isActive ? 'Active' : 'Disabled' }}
              </button>
            </div>

            <!-- Page Title -->
            <h3 class="font-[var(--ff-syne)] font-bold text-[1.15rem] mb-1">
              {{ item.title }}
            </h3>
            <div class="flex items-center gap-2 mb-4">
              <span class="text-[0.75rem] font-semibold" :class="getTitleHealthClass(item.title)">
                {{ item.title.length }} chars {{ getTitleHealthText(item.title) }}
              </span>
              <span class="text-[#6b7280] text-[0.75rem]">•</span>
              <span class="text-[#6b7280] dark:text-[#9ca3af] text-[0.75rem] truncate max-w-[250px]">
                Canonical: {{ item.canonicalUrl || 'Auto / Default' }}
              </span>
            </div>

            <!-- Description -->
            <p class="text-[#6b7280] dark:text-[#9ca3af] text-[0.85rem] mb-4 line-clamp-2">
              {{ item.description || 'No description provided yet.' }}
            </p>
            <div v-if="item.description" class="text-[0.75rem] mb-4" :class="getDescHealthClass(item.description)">
              {{ item.description.length }} chars {{ getDescHealthText(item.description) }}
            </div>

            <!-- Metadata Badges (Robots, OpenGraph, Schema) -->
            <div class="flex flex-wrap gap-2 mb-4">
              <span class="bg-[#f3f4f6] dark:bg-[#1f2937] text-[#4b5563] dark:text-[#d1d5db] px-2 py-[3px] rounded-md text-[0.75rem] font-semibold">
                <i class="bi bi-robot mr-1"></i> {{ item.robots || 'index, follow' }}
              </span>
              <span v-if="item.ogImage" class="bg-blue-500/12 text-blue-600 dark:text-blue-400 px-2 py-[3px] rounded-md text-[0.75rem] font-semibold">
                <i class="bi bi-card-image mr-1"></i> Social Image
              </span>
              <span v-if="item.structuredData" class="bg-violet-500/12 text-violet-600 dark:text-violet-400 px-2 py-[3px] rounded-md text-[0.75rem] font-semibold">
                <i class="bi bi-braces mr-1"></i> JSON-LD
              </span>
              <span v-if="item.themeColor" class="bg-[#f3f4f6] dark:bg-[#1f2937] text-[#4b5563] dark:text-[#d1d5db] px-2 py-[3px] rounded-md text-[0.75rem] font-semibold">
                <span class="inline-block w-2.5 h-2.5 rounded-full border border-black/15 mr-1" :style="{ backgroundColor: item.themeColor }"></span>
                {{ item.themeColor }}
              </span>
            </div>
          </div>

          <!-- Card Actions Footer -->
          <div class="flex items-center justify-between pt-4 border-t border-[#e5e7eb] dark:border-[#262630] mt-4">
            <button
              type="button"
              class="bg-transparent border-0 text-[#e76f2b] hover:underline cursor-pointer p-0 flex items-center gap-1.5 text-[0.85rem] font-bold"
              @click="openPreviewModal(item)"
            >
              <i class="bi bi-eye"></i>
              <span>SERP &amp; Social Preview</span>
            </button>

            <div class="flex items-center gap-2">
              <button
                type="button"
                class="border border-blue-500 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white rounded-full px-3 py-1 text-xs font-semibold bg-transparent cursor-pointer transition-colors"
                @click="openEditModal(item)"
              >
                <i class="bi bi-pencil mr-1"></i> Edit
              </button>
              <button
                v-if="item.page !== 'home'"
                type="button"
                class="border border-red-500 text-red-600 dark:text-red-400 hover:bg-red-600 hover:text-white rounded-full py-1 px-2.5 text-xs bg-transparent cursor-pointer transition-colors"
                title="Delete SEO config"
                @click="confirmDelete(item.id, item.page)"
              >
                <i class="bi bi-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else class="text-center p-12 rounded-2xl border border-[#e5e7eb] dark:border-[#262630] bg-white dark:bg-[#141419]">
      <i class="bi bi-search text-4xl text-[#6b7280] mb-4 block"></i>
      <h3 class="text-xl font-bold mb-1">No SEO configurations found</h3>
      <p class="text-[#6b7280] dark:text-[#9ca3af] text-[0.85rem] mb-6">
        {{ searchQuery ? 'Try adjusting your search criteria.' : 'Start adding custom SEO metadata for your portfolio pages.' }}
      </p>
      <button
        type="button"
        class="bg-[#e76f2b] hover:bg-[#d25a17] text-white font-bold text-[0.875rem] px-5 py-2.5 rounded-[10px] inline-flex items-center gap-2 border-0 cursor-pointer"
        @click="openAddModal"
      >
        <i class="bi bi-plus-circle"></i>
        <span>Create First SEO Entry</span>
      </button>
    </div>

    <!-- Add / Edit SEO Modal -->
    <div
      v-if="isFormModalOpen"
      class="fixed inset-0 bg-black/65 backdrop-blur-xs flex items-center justify-center z-50 p-4"
      @click.self="isFormModalOpen = false"
    >
      <div class="bg-white dark:bg-[#141419] border border-[#e5e7eb] dark:border-[#262630] dark:text-[#f1f1f5] p-6 md:p-10 rounded-2xl shadow-xl w-full relative max-h-[90vh] overflow-y-auto max-w-[820px]">
        <button
          type="button"
          class="bg-transparent border-0 text-xl text-[#9ca3af] hover:text-[#111827] dark:hover:text-white cursor-pointer absolute top-4 right-4"
          aria-label="Close"
          @click="isFormModalOpen = false"
        >
          <i class="bi bi-x-lg"></i>
        </button>

        <div class="flex items-center justify-between mb-4 pr-8">
          <h3 class="font-[var(--ff-syne)] font-extrabold text-[1.45rem] mb-0">
            {{ editingSeo.id ? `Edit SEO: /${editingSeo.page}` : 'Add Page SEO' }}
          </h3>
          <span class="bg-[#6b7280]/15 text-[#4b5563] dark:text-[#d1d5db] px-3 py-1 rounded-full text-[0.75rem] font-bold">
            {{ activeTab.toUpperCase() }}
          </span>
        </div>

        <!-- Modal Form Navigation Tabs -->
        <div class="flex gap-2 border-b border-[#e5e7eb] dark:border-[#262630] mb-6 pb-2 overflow-x-auto">
          <button
            type="button"
            :class="[
              'bg-transparent border-0 border-b-2 px-4 py-2 font-semibold text-[0.85rem] cursor-pointer whitespace-nowrap transition-colors',
              activeTab === 'general' ? 'text-[#e76f2b] border-[#e76f2b]' : 'text-[#6b7280] border-transparent hover:text-[#111827] dark:hover:text-white'
            ]"
            @click="activeTab = 'general'"
          >
            <i class="bi bi-google mr-1"></i> General &amp; Google SERP
          </button>
          <button
            type="button"
            :class="[
              'bg-transparent border-0 border-b-2 px-4 py-2 font-semibold text-[0.85rem] cursor-pointer whitespace-nowrap transition-colors',
              activeTab === 'social' ? 'text-[#e76f2b] border-[#e76f2b]' : 'text-[#6b7280] border-transparent hover:text-[#111827] dark:hover:text-white'
            ]"
            @click="activeTab = 'social'"
          >
            <i class="bi bi-share mr-1"></i> Social &amp; OpenGraph
          </button>
          <button
            type="button"
            :class="[
              'bg-transparent border-0 border-b-2 px-4 py-2 font-semibold text-[0.85rem] cursor-pointer whitespace-nowrap transition-colors',
              activeTab === 'advanced' ? 'text-[#e76f2b] border-[#e76f2b]' : 'text-[#6b7280] border-transparent hover:text-[#111827] dark:hover:text-white'
            ]"
            @click="activeTab = 'advanced'"
          >
            <i class="bi bi-code-slash mr-1"></i> Schema &amp; Advanced
          </button>
          <button
            type="button"
            :class="[
              'bg-transparent border-0 border-b-2 px-4 py-2 font-semibold text-[0.85rem] cursor-pointer whitespace-nowrap transition-colors',
              activeTab === 'preview' ? 'text-[#e76f2b] border-[#e76f2b]' : 'text-[#6b7280] border-transparent hover:text-[#111827] dark:hover:text-white'
            ]"
            @click="activeTab = 'preview'"
          >
            <i class="bi bi-eye mr-1"></i> Live Simulator
          </button>
        </div>

        <form @submit.prevent="handleSaveSeo">
          <!-- TAB 1: General & Google SERP -->
          <div v-show="activeTab === 'general'" class="flex flex-col gap-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">
                  Page Identifier / Route Slug *
                </label>
                <div class="flex items-stretch">
                  <span class="inline-flex items-center px-3 bg-[#f3f4f6] border-[1.5px] border-r-0 border-[#d1d5db] rounded-l-[5px] text-[0.85rem] text-[#4b5563]">/</span>
                  <input
                    v-model="editingSeo.page"
                    type="text"
                    class="flex-1 min-w-0 rounded-r-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none disabled:opacity-60"
                    placeholder="e.g. home, about, projects, contact"
                    :disabled="editingSeo.id !== undefined && editingSeo.page === 'home'"
                    required
                  />
                </div>
                <div class="text-[0.75rem] text-[#6b7280] dark:text-[#9ca3af] mt-1">
                  Use "home" for the landing page or route slugs like "about", "projects", "services".
                </div>
              </div>

              <div>
                <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Robots Directive</label>
                <select
                  v-model="editingSeo.robots"
                  class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                >
                  <option value="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
                    Index &amp; Follow (Recommended for Public)
                  </option>
                  <option value="index, follow">Standard (index, follow)</option>
                  <option value="noindex, follow">No Index, Follow links</option>
                  <option value="noindex, nofollow">Private (noindex, nofollow)</option>
                </select>
              </div>
            </div>

            <!-- Title Tag -->
            <div>
              <div class="flex items-center justify-between mb-1">
                <label class="font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-0">Meta Title Tag *</label>
                <span class="text-[0.75rem] font-semibold" :class="getTitleHealthClass(editingSeo.title || '')">
                  {{ (editingSeo.title || '').length }} / 60 characters
                </span>
              </div>
              <input
                v-model="editingSeo.title"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="e.g. Leang Honghav | Lead Product Designer & Full-Stack UI Developer"
                required
              />
              <div class="text-[0.75rem] text-[#6b7280] dark:text-[#9ca3af] mt-1">
                Appears in browser tabs and search engine headlines. Best kept between 50 and 60 characters.
              </div>
            </div>

            <!-- Description -->
            <div>
              <div class="flex items-center justify-between mb-1">
                <label class="font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-0">Meta Description</label>
                <span class="text-[0.75rem] font-semibold" :class="getDescHealthClass(editingSeo.description || '')">
                  {{ (editingSeo.description || '').length }} / 160 characters
                </span>
              </div>
              <textarea
                v-model="editingSeo.description"
                rows="3"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="Summarize the page content for search engines..."
              ></textarea>
              <div class="text-[0.75rem] text-[#6b7280] dark:text-[#9ca3af] mt-1">
                Summarizes page topic under search engine results. Recommended: 120-160 characters.
              </div>
            </div>

            <!-- Keywords & Author -->
            <div class="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div class="col-span-1 md:col-span-7">
                <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Keywords (Comma separated)</label>
                <input
                  v-model="editingSeo.keywords"
                  type="text"
                  class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                  placeholder="e.g. Product Designer, UI/UX, Nuxt 3, Portfolio"
                />
              </div>

              <div class="col-span-1 md:col-span-5">
                <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Author</label>
                <input
                  v-model="editingSeo.author"
                  type="text"
                  class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                  placeholder="e.g. Leang Honghav"
                />
              </div>
            </div>

            <!-- Canonical URL -->
            <div>
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Canonical URL</label>
              <input
                v-model="editingSeo.canonicalUrl"
                type="url"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="https://portfolio.leanghonghav.site/page"
              />
              <div class="text-[0.75rem] text-[#6b7280] dark:text-[#9ca3af] mt-1">
                Prevents duplicate content penalties by specifying the preferred URL.
              </div>
            </div>
          </div>

          <!-- TAB 2: Social & OpenGraph -->
          <div v-show="activeTab === 'social'" class="flex flex-col gap-4">
            <div class="bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 text-sky-800 dark:text-sky-200 py-2.5 px-3.5 rounded-xl text-[0.75rem] mb-1">
              <i class="bi bi-info-circle mr-1"></i>
              Social meta tags control the title, snippet, and image preview shown when links are shared on LinkedIn, Twitter, Slack, and Facebook.
            </div>

            <div class="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div class="col-span-1 md:col-span-8">
                <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">OpenGraph Title (og:title)</label>
                <input
                  v-model="editingSeo.ogTitle"
                  type="text"
                  class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                  :placeholder="editingSeo.title || 'Defaults to Meta Title'"
                />
              </div>

              <div class="col-span-1 md:col-span-4">
                <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">OpenGraph Type (og:type)</label>
                <select
                  v-model="editingSeo.ogType"
                  class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                >
                  <option value="website">website</option>
                  <option value="profile">profile</option>
                  <option value="article">article</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">OpenGraph Description (og:description)</label>
              <textarea
                v-model="editingSeo.ogDescription"
                rows="2"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                :placeholder="editingSeo.description || 'Defaults to Meta Description'"
              ></textarea>
            </div>

            <div>
              <AdminImageUploadField
                v-model="editingSeo.ogImage"
                label="OpenGraph Preview Image (og:image)"
                folder="seo"
                placeholder="/images/hero/profile.webp or https://..."
                preview-shape="landscape"
              />
            </div>

            <hr class="my-2 border-[#e5e7eb] dark:border-[#262630]" />

            <!-- Twitter Card specifics -->
            <div class="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div class="col-span-1 md:col-span-4">
                <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Twitter Card Type</label>
                <select
                  v-model="editingSeo.twitterCard"
                  class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                >
                  <option value="summary_large_image">summary_large_image (Large preview)</option>
                  <option value="summary">summary (Small thumbnail)</option>
                </select>
              </div>

              <div class="col-span-1 md:col-span-8">
                <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Twitter Title</label>
                <input
                  v-model="editingSeo.twitterTitle"
                  type="text"
                  class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                  :placeholder="editingSeo.ogTitle || editingSeo.title || 'Defaults to OG/Title'"
                />
              </div>
            </div>

            <div>
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Twitter Description</label>
              <input
                v-model="editingSeo.twitterDescription"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                :placeholder="editingSeo.ogDescription || editingSeo.description || 'Defaults to OG/Description'"
              />
            </div>

            <div>
              <AdminImageUploadField
                v-model="editingSeo.twitterImage"
                label="Twitter Image"
                folder="seo"
                :placeholder="editingSeo.ogImage || 'Defaults to OG Image'"
                preview-shape="landscape"
              />
            </div>
          </div>

          <!-- TAB 3: Schema & Advanced -->
          <div v-show="activeTab === 'advanced'" class="flex flex-col gap-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
              <div>
                <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Theme Color (Mobile browser bar)</label>
                <div class="flex items-stretch">
                  <input
                    v-model="editingSeo.themeColor"
                    type="text"
                    class="flex-1 min-w-0 rounded-l-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none"
                    placeholder="#0c0c0e"
                  />
                  <input
                    v-model="editingSeo.themeColor"
                    type="color"
                    class="w-12 rounded-r-[5px] bg-white border-[1.5px] border-l-0 border-[#d1d5db] p-1 cursor-pointer"
                    title="Choose theme color"
                  />
                </div>
              </div>

              <div class="pt-4">
                <label class="inline-flex items-center gap-2 cursor-pointer" for="isActiveCheck">
                  <input
                    id="isActiveCheck"
                    v-model="editingSeo.isActive"
                    class="w-4 h-4 accent-[#e76f2b] cursor-pointer"
                    type="checkbox"
                  />
                  <span class="font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb]">
                    Active on public site
                  </span>
                </label>
                <div class="text-[0.75rem] text-[#6b7280] dark:text-[#9ca3af] mt-1">
                  Toggle whether Nuxt should inject this SEO metadata into the HTML head.
                </div>
              </div>
            </div>

            <!-- Structured Data (JSON-LD) -->
            <div>
              <div class="flex items-center justify-between mb-1.5">
                <label class="font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-0">Structured Data (Schema.org JSON-LD)</label>
                <div class="flex gap-1.5">
                  <button
                    type="button"
                    class="border border-[#d1d5db] text-[#4b5563] dark:text-[#d1d5db] hover:bg-[#f3f4f6] dark:hover:bg-[#262630] py-0.5 px-2 text-[0.75rem] rounded bg-transparent cursor-pointer"
                    @click="applyPersonPreset"
                  >
                    Person Preset
                  </button>
                  <button
                    type="button"
                    class="border border-[#d1d5db] text-[#4b5563] dark:text-[#d1d5db] hover:bg-[#f3f4f6] dark:hover:bg-[#262630] py-0.5 px-2 text-[0.75rem] rounded bg-transparent cursor-pointer"
                    @click="applyWebSitePreset"
                  >
                    WebSite Preset
                  </button>
                </div>
              </div>
              <textarea
                v-model="jsonLdInput"
                rows="6"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium font-mono text-[0.75rem] px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder='{ "@context": "https://schema.org", "@type": "Person", "name": "Leang Honghav" }'
              ></textarea>
              <div v-if="jsonLdError" class="text-red-600 text-[0.75rem] mt-1">
                <i class="bi bi-exclamation-triangle mr-1"></i> Invalid JSON: {{ jsonLdError }}
              </div>
            </div>

            <!-- Custom Meta Tags -->
            <div>
              <div class="flex items-center justify-between mb-2">
                <label class="font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-0">Custom Meta Tags</label>
                <button
                  type="button"
                  class="border border-[#d1d5db] text-[#4b5563] dark:text-[#d1d5db] hover:bg-[#f3f4f6] dark:hover:bg-[#262630] rounded-full py-1 px-3 text-[0.75rem] bg-transparent cursor-pointer"
                  @click="addCustomMetaTag"
                >
                  <i class="bi bi-plus"></i> Add Meta Tag
                </button>
              </div>

              <div v-if="editingSeo.metaTags && editingSeo.metaTags.length > 0" class="flex flex-col gap-2">
                <div
                  v-for="(tag, idx) in editingSeo.metaTags"
                  :key="idx"
                  class="flex items-center gap-2"
                >
                  <input
                    v-model="tag.name"
                    type="text"
                    class="flex-1 rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-xs px-2.5 py-2 focus:border-[#e76f2b] focus:outline-none"
                    placeholder="name (e.g. theme-color)"
                  />
                  <input
                    v-model="tag.content"
                    type="text"
                    class="flex-2 rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-xs px-2.5 py-2 focus:border-[#e76f2b] focus:outline-none"
                    placeholder="content value"
                  />
                  <button
                    type="button"
                    class="border border-red-500 text-red-600 hover:bg-red-600 hover:text-white py-1 px-2.5 rounded-full bg-transparent cursor-pointer text-xs"
                    @click="removeCustomMetaTag(idx)"
                  >
                    <i class="bi bi-x"></i>
                  </button>
                </div>
              </div>
              <div v-else class="text-[#6b7280] dark:text-[#9ca3af] text-[0.75rem] italic">
                No custom meta tags added.
              </div>
            </div>
          </div>

          <!-- TAB 4: Live Simulator -->
          <div v-show="activeTab === 'preview'" class="flex flex-col gap-6">
            <!-- Google SERP Simulator -->
            <div>
              <h4 class="text-[0.85rem] font-bold uppercase text-[#6b7280] dark:text-[#9ca3af] mb-2">
                <i class="bi bi-google mr-1"></i> Google Search Result Simulator
              </h4>
              <div class="bg-white border border-[#dfe1e5] shadow-[0_1px_6px_rgba(32,33,36,0.08)] font-[arial,sans-serif] p-6 rounded-xl">
                <div class="text-[#202124] text-[0.75rem] mb-1 flex items-center gap-1">
                  <span>🌐</span>
                  <span>portfolio.leanghonghav.site</span>
                  <span class="text-[#6b7280]">› {{ editingSeo.page }}</span>
                </div>
                <div class="text-[#1a0dab] hover:underline font-medium text-xl mb-1 cursor-pointer">
                  {{ editingSeo.title || 'Your Page Title Will Appear Here' }}
                </div>
                <div class="text-[#4d5156] leading-[1.58] text-[0.85rem]">
                  {{ editingSeo.description || 'Your meta description will appear here as the summary snippet under the blue title in Google Search results.' }}
                </div>
              </div>
            </div>

            <!-- Social Card Simulator -->
            <div>
              <h4 class="text-[0.85rem] font-bold uppercase text-[#6b7280] dark:text-[#9ca3af] mb-2">
                <i class="bi bi-share mr-1"></i> Social Sharing Card Simulator (Facebook / LinkedIn / Twitter)
              </h4>
              <div class="bg-[#f0f2f5] border border-[#dadde1] rounded-xl overflow-hidden max-w-[520px]">
                <div class="bg-[#18181b] text-center h-[220px] overflow-hidden">
                  <img
                    v-if="editingSeo.ogImage || editingSeo.twitterImage"
                    :src="editingSeo.ogImage || editingSeo.twitterImage"
                    alt="Social Card Preview"
                    class="w-full h-full object-cover"
                  />
                  <div v-else class="h-full flex flex-col items-center justify-center text-white/50">
                    <i class="bi bi-image text-4xl mb-2"></i>
                    <span class="text-[0.75rem]">No Social Card Image Provided</span>
                  </div>
                </div>
                <div class="p-3 bg-white border-t border-[#e5e7eb]">
                  <div class="uppercase text-[#6b7280] text-[0.75rem] font-semibold mb-1">portfolio.leanghonghav.site</div>
                  <div class="font-bold text-base text-[#111827] mb-1">
                    {{ editingSeo.ogTitle || editingSeo.title || 'Your Page Title' }}
                  </div>
                  <div class="text-[#6b7280] text-[0.75rem] line-clamp-2">
                    {{ editingSeo.ogDescription || editingSeo.description || 'Your page description will appear here on shared link previews.' }}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Form Actions Footer -->
          <div class="flex items-center justify-between mt-6 pt-4 border-t border-[#e5e7eb] dark:border-[#262630]">
            <div class="flex items-center gap-2">
              <span v-if="activeTab !== 'preview'" class="text-[0.75rem] text-[#6b7280] dark:text-[#9ca3af]">
                Tip: Check the Live Simulator tab to view SERP preview.
              </span>
            </div>

            <div class="flex items-center gap-3">
              <button
                type="button"
                class="bg-[#6b7280] text-white hover:bg-[#4b5563] border-0 rounded-full px-5 py-2 text-sm font-semibold cursor-pointer transition-colors"
                @click="isFormModalOpen = false"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="bg-[#e76f2b] hover:bg-[#d25a17] text-white font-bold text-[0.875rem] px-5 py-2.5 rounded-[10px] inline-flex items-center gap-2 border-0 shadow-[0_4px_14px_rgba(231,111,43,0.25)] cursor-pointer disabled:opacity-60"
                :disabled="isSaving || !!jsonLdError"
              >
                <i v-if="isSaving" class="bi bi-arrow-repeat animate-spin"></i>
                <span>{{ isSaving ? 'Saving...' : 'Save SEO Content' }}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>

    <!-- Standalone SERP & Social Preview Modal -->
    <div
      v-if="isPreviewModalOpen && previewItem"
      class="fixed inset-0 bg-black/65 backdrop-blur-xs flex items-center justify-center z-50 p-4"
      @click.self="isPreviewModalOpen = false"
    >
      <div class="bg-white dark:bg-[#141419] border border-[#e5e7eb] dark:border-[#262630] dark:text-[#f1f1f5] p-6 md:p-10 rounded-2xl shadow-xl w-full relative max-h-[90vh] overflow-y-auto max-w-[680px]">
        <button
          type="button"
          class="bg-transparent border-0 text-xl text-[#9ca3af] hover:text-[#111827] dark:hover:text-white cursor-pointer absolute top-4 right-4"
          aria-label="Close"
          @click="isPreviewModalOpen = false"
        >
          <i class="bi bi-x-lg"></i>
        </button>

        <h3 class="font-[var(--ff-syne)] font-extrabold text-[1.45rem] mb-1">SERP &amp; Social Preview</h3>
        <p class="text-[#6b7280] dark:text-[#9ca3af] text-[0.85rem] mb-6">
          Real-time simulation for <strong>/{{ previewItem.page }}</strong>
        </p>

        <!-- Google SERP -->
        <h4 class="text-[0.85rem] font-bold uppercase text-[#6b7280] dark:text-[#9ca3af] mb-2">Google Search Result</h4>
        <div class="bg-white border border-[#dfe1e5] shadow-[0_1px_6px_rgba(32,33,36,0.08)] font-[arial,sans-serif] p-6 rounded-xl mb-6">
          <div class="text-[#202124] text-[0.75rem] mb-1 flex items-center gap-1">
            <span>🌐</span>
            <span>portfolio.leanghonghav.site</span>
            <span class="text-[#6b7280]">› {{ previewItem.page }}</span>
          </div>
          <div class="text-[#1a0dab] hover:underline font-medium text-xl mb-1 cursor-pointer">
            {{ previewItem.title }}
          </div>
          <div class="text-[#4d5156] leading-[1.58] text-[0.85rem]">
            {{ previewItem.description || 'No description set.' }}
          </div>
        </div>

        <!-- Social Share Card -->
        <h4 class="text-[0.85rem] font-bold uppercase text-[#6b7280] dark:text-[#9ca3af] mb-2">Social Sharing Card</h4>
        <div class="bg-[#f0f2f5] border border-[#dadde1] rounded-xl overflow-hidden mb-6">
          <div class="bg-[#18181b] text-center h-[220px] overflow-hidden">
            <img
              v-if="previewItem.ogImage || previewItem.twitterImage"
              :src="previewItem.ogImage || previewItem.twitterImage"
              alt="OG Preview"
              class="w-full h-full object-cover"
            />
            <div v-else class="h-full flex flex-col items-center justify-center text-white/50">
              <i class="bi bi-image text-4xl mb-2"></i>
              <span class="text-[0.75rem]">No Social Card Image</span>
            </div>
          </div>
          <div class="p-3 bg-white border-t border-[#e5e7eb]">
            <div class="uppercase text-[#6b7280] text-[0.75rem] font-semibold mb-1">portfolio.leanghonghav.site</div>
            <div class="font-bold text-base text-[#111827] mb-1">
              {{ previewItem.ogTitle || previewItem.title }}
            </div>
            <div class="text-[#6b7280] text-[0.75rem] line-clamp-2">
              {{ previewItem.ogDescription || previewItem.description || 'No description provided.' }}
            </div>
          </div>
        </div>

        <div class="flex justify-end">
          <button
            type="button"
            class="bg-[#6b7280] text-white hover:bg-[#4b5563] border-0 rounded-full px-5 py-2 text-sm font-semibold cursor-pointer transition-colors"
            @click="isPreviewModalOpen = false"
          >
            Close
          </button>
        </div>
      </div>
    </div>

    <!-- Toast Notification -->
    <div
      v-if="toastMessage"
      class="animate-slide-in fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 text-white"
      :class="toastType === 'error' ? 'bg-red-600' : 'bg-emerald-600'"
    >
      <i :class="toastType === 'error' ? 'bi bi-x-circle-fill' : 'bi bi-check-circle-fill'"></i>
      <span class="font-medium text-[0.85rem]">{{ toastMessage }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { usePortfolioApi } from '~/composables/usePortfolioApi'
import type { SeoContent } from '~/model'

definePageMeta({
  layout: 'admin',
})

const { fetchSeoList, saveSeo, deleteSeo } = usePortfolioApi()

const seoList = ref<SeoContent[]>([])
const isLoading = ref(false)
const isSaving = ref(false)
const searchQuery = ref('')
const activeFilter = ref('all')
const isFormModalOpen = ref(false)
const isPreviewModalOpen = ref(false)
const previewItem = ref<SeoContent | null>(null)
const activeTab = ref<'general' | 'social' | 'advanced' | 'preview'>('general')

const toastMessage = ref('')
const toastType = ref<'success' | 'error'>('success')

const showToast = (message: string, type: 'success' | 'error' = 'success') => {
  toastMessage.value = message
  toastType.value = type
  setTimeout(() => {
    toastMessage.value = ''
  }, 3500)
}

const editingSeo = ref<Partial<SeoContent>>({
  page: '',
  title: '',
  description: '',
  keywords: '',
  author: 'Leang Honghav',
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  canonicalUrl: '',
  ogTitle: '',
  ogDescription: '',
  ogImage: '/images/hero/profile.webp',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: '',
  twitterDescription: '',
  twitterImage: '',
  themeColor: '#0c0c0e',
  structuredData: undefined,
  metaTags: [],
  isActive: true,
})

const jsonLdInput = ref('')
const jsonLdError = ref('')

watch(jsonLdInput, (val) => {
  if (!val.trim()) {
    jsonLdError.value = ''
    editingSeo.value.structuredData = undefined
    return
  }
  try {
    const parsed = JSON.parse(val)
    editingSeo.value.structuredData = parsed
    jsonLdError.value = ''
  } catch (err: any) {
    jsonLdError.value = err.message || 'Invalid JSON syntax'
  }
})

const loadSeoData = async () => {
  isLoading.value = true
  try {
    seoList.value = await fetchSeoList()
  } catch {
    showToast('Failed to load SEO data', 'error')
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  loadSeoData()
})

// Metrics
const activeCount = computed(() => seoList.value.filter((s) => s.isActive).length)
const socialCardsCount = computed(() => seoList.value.filter((s) => !!s.ogImage).length)
const structuredDataCount = computed(() => seoList.value.filter((s) => !!s.structuredData).length)

// Filtered List
const filteredSeoList = computed(() => {
  let list = [...seoList.value]

  if (activeFilter.value === 'active') {
    list = list.filter((s) => s.isActive)
  } else if (activeFilter.value === 'inactive') {
    list = list.filter((s) => !s.isActive)
  }

  if (searchQuery.value.trim()) {
    const q = searchQuery.value.trim().toLowerCase()
    list = list.filter(
      (s) =>
        s.page.toLowerCase().includes(q) ||
        s.title.toLowerCase().includes(q) ||
        (s.description && s.description.toLowerCase().includes(q)),
    )
  }

  return list
})

// Helpers for Character Count Health
const getTitleHealthClass = (title: string) => {
  const len = title.length
  if (len >= 45 && len <= 65) return 'text-emerald-600 dark:text-emerald-400'
  if (len > 0 && len < 45) return 'text-amber-600 dark:text-amber-400'
  if (len > 65) return 'text-red-600 dark:text-red-400'
  return 'text-[#6b7280]'
}

const getTitleHealthText = (title: string) => {
  const len = title.length
  if (len >= 45 && len <= 65) return '(Optimal)'
  if (len > 0 && len < 45) return '(Too short)'
  if (len > 65) return '(May truncate)'
  return ''
}

const getDescHealthClass = (desc: string) => {
  const len = desc.length
  if (len >= 120 && len <= 165) return 'text-emerald-600 dark:text-emerald-400'
  if (len > 0 && len < 120) return 'text-amber-600 dark:text-amber-400'
  if (len > 165) return 'text-red-600 dark:text-red-400'
  return 'text-[#6b7280]'
}

const getDescHealthText = (desc: string) => {
  const len = desc.length
  if (len >= 120 && len <= 165) return '(Optimal)'
  if (len > 0 && len < 120) return '(A bit short)'
  if (len > 165) return '(Truncated by Google)'
  return ''
}

// Modal Actions
const openAddModal = () => {
  editingSeo.value = {
    page: '',
    title: '',
    description: '',
    keywords: '',
    author: 'Leang Honghav',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    canonicalUrl: '',
    ogTitle: '',
    ogDescription: '',
    ogImage: '/images/hero/profile.webp',
    ogType: 'website',
    twitterCard: 'summary_large_image',
    twitterTitle: '',
    twitterDescription: '',
    twitterImage: '',
    themeColor: '#0c0c0e',
    structuredData: undefined,
    metaTags: [],
    isActive: true,
  }
  jsonLdInput.value = ''
  jsonLdError.value = ''
  activeTab.value = 'general'
  isFormModalOpen.value = true
}

const openEditModal = (item: SeoContent) => {
  editingSeo.value = JSON.parse(JSON.stringify(item))
  if (editingSeo.value.structuredData) {
    jsonLdInput.value = JSON.stringify(editingSeo.value.structuredData, null, 2)
  } else {
    jsonLdInput.value = ''
  }
  jsonLdError.value = ''
  activeTab.value = 'general'
  isFormModalOpen.value = true
}

const openPreviewModal = (item: SeoContent) => {
  previewItem.value = item
  isPreviewModalOpen.value = true
}

const addCustomMetaTag = () => {
  if (!editingSeo.value.metaTags) {
    editingSeo.value.metaTags = []
  }
  editingSeo.value.metaTags.push({ name: '', content: '' })
}

const removeCustomMetaTag = (idx: number) => {
  if (editingSeo.value.metaTags) {
    editingSeo.value.metaTags.splice(idx, 1)
  }
}

const applyPersonPreset = () => {
  const preset = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Leang Honghav',
    jobTitle: 'Lead Product Designer & Full-Stack UI Developer',
    url: 'https://portfolio.leanghonghav.site',
    sameAs: [
      'https://github.com/leanghonghav168',
      'https://linkedin.com',
      'https://dribbble.com',
      'https://behance.net',
    ],
  }
  jsonLdInput.value = JSON.stringify(preset, null, 2)
}

const applyWebSitePreset = () => {
  const preset = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Leang Honghav Portfolio',
    url: 'https://portfolio.leanghonghav.site',
    description: editingSeo.value.description || 'Lead Product Designer Portfolio',
  }
  jsonLdInput.value = JSON.stringify(preset, null, 2)
}

const toggleActiveStatus = async (item: SeoContent) => {
  const updatedStatus = !item.isActive
  try {
    await saveSeo({ id: item.id, isActive: updatedStatus })
    item.isActive = updatedStatus
    showToast(`Page "/${item.page}" set to ${updatedStatus ? 'Active' : 'Disabled'}`)
  } catch {
    item.isActive = updatedStatus
    showToast(`Updated "/${item.page}" locally (Backend offline)`)
  }
}

const handleSaveSeo = async () => {
  if (jsonLdError.value) {
    showToast('Please fix JSON-LD syntax error before saving', 'error')
    activeTab.value = 'advanced'
    return
  }

  isSaving.value = true
  try {
    const saved = await saveSeo(editingSeo.value)
    isFormModalOpen.value = false
    await loadSeoData()
    showToast(`SEO content for "/${saved.page || editingSeo.value.page}" saved successfully!`)
  } catch {
    if (editingSeo.value.id) {
      const idx = seoList.value.findIndex((s) => s.id === editingSeo.value.id)
      if (idx !== -1) {
        seoList.value[idx] = { ...(editingSeo.value as SeoContent) }
      }
    } else {
      seoList.value.push({
        ...(editingSeo.value as SeoContent),
        id: Date.now(),
      })
    }
    isFormModalOpen.value = false
    showToast(`Saved "/${editingSeo.value.page}" locally (Backend offline)`)
  } finally {
    isSaving.value = false
  }
}

const confirmDelete = async (id: number, page: string) => {
  if (confirm(`Are you sure you want to delete SEO settings for page "/${page}"?`)) {
    try {
      await deleteSeo(id)
      await loadSeoData()
      showToast(`SEO content for "/${page}" deleted successfully`)
    } catch {
      seoList.value = seoList.value.filter((s) => s.id !== id)
      showToast(`Deleted "/${page}" locally`)
    }
  }
}
</script>
