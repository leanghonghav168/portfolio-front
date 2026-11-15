<template>
  <div class="admin-seo-view">
    <!-- Header -->
    <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
      <div>
        <h1 class="page-headline mb-1">SEO & Metadata Manager</h1>
        <p class="text-muted mb-0 fs-7">
          Optimize search engine visibility, OpenGraph social previews, structured JSON-LD schemas, and robots indexing per page.
        </p>
      </div>

      <div class="d-flex align-items-center gap-2">
        <button
          type="button"
          class="btn-secondary-admin"
          :disabled="isLoading"
          title="Refresh SEO data from server"
          @click="loadSeoData"
        >
          <i :class="['bi bi-arrow-clockwise', { 'spin-icon': isLoading }]"></i>
          <span>Sync</span>
        </button>

        <button
          type="button"
          class="btn-primary-admin"
          @click="openAddModal"
        >
          <i class="bi bi-plus-circle"></i>
          <span>Add Page SEO</span>
        </button>
      </div>
    </div>

    <!-- Quick Stats Cards -->
    <div class="row g-3 mb-4">
      <div class="col-xl-3 col-sm-6 col-12">
        <div class="stat-mini-card p-3 rounded-4 d-flex align-items-center gap-3">
          <div class="stat-mini-icon bg-orange-subtle text-orange">
            <i class="bi bi-file-earmark-code fs-4"></i>
          </div>
          <div>
            <div class="fs-4 fw-bold">{{ seoList.length }}</div>
            <div class="text-muted fs-8 text-uppercase fw-semibold">Configured Pages</div>
          </div>
        </div>
      </div>

      <div class="col-xl-3 col-sm-6 col-12">
        <div class="stat-mini-card p-3 rounded-4 d-flex align-items-center gap-3">
          <div class="stat-mini-icon bg-success-subtle text-success">
            <i class="bi bi-check-circle-fill fs-4"></i>
          </div>
          <div>
            <div class="fs-4 fw-bold">{{ activeCount }}</div>
            <div class="text-muted fs-8 text-uppercase fw-semibold">Active & Indexed</div>
          </div>
        </div>
      </div>

      <div class="col-xl-3 col-sm-6 col-12">
        <div class="stat-mini-card p-3 rounded-4 d-flex align-items-center gap-3">
          <div class="stat-mini-icon bg-primary-subtle text-primary">
            <i class="bi bi-share-fill fs-4"></i>
          </div>
          <div>
            <div class="fs-4 fw-bold">{{ socialCardsCount }}</div>
            <div class="text-muted fs-8 text-uppercase fw-semibold">With Social Share Cards</div>
          </div>
        </div>
      </div>

      <div class="col-xl-3 col-sm-6 col-12">
        <div class="stat-mini-card p-3 rounded-4 d-flex align-items-center gap-3">
          <div class="stat-mini-icon bg-info-subtle text-info">
            <i class="bi bi-diagram-3-fill fs-4"></i>
          </div>
          <div>
            <div class="fs-4 fw-bold">{{ structuredDataCount }}</div>
            <div class="text-muted fs-8 text-uppercase fw-semibold">Rich JSON-LD Schemas</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Search & Filter Bar -->
    <div class="filter-bar p-3 rounded-4 mb-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
      <div class="search-input-wrapper position-relative flex-grow-1" style="max-width: 380px;">
        <i class="bi bi-search position-absolute top-50 start-3 translate-middle-y text-muted"></i>
        <input
          v-model="searchQuery"
          type="text"
          class="form-control rounded-pill ps-5"
          placeholder="Search page slug or title tag..."
        />
      </div>

      <div class="d-flex align-items-center gap-2">
        <span class="fs-8 text-muted fw-bold text-uppercase">Filter:</span>
        <button
          v-for="filter in ['all', 'active', 'inactive']"
          :key="filter"
          type="button"
          :class="['btn-filter rounded-pill px-3 py-1 fs-8 text-capitalize', { active: activeFilter === filter }]"
          @click="activeFilter = filter"
        >
          {{ filter }}
        </button>
      </div>
    </div>

    <!-- SEO Pages Cards Grid -->
    <div v-if="filteredSeoList.length > 0" class="row g-4">
      <div
        v-for="item in filteredSeoList"
        :key="item.id"
        class="col-xl-6 col-12"
      >
        <div class="seo-admin-card p-4 rounded-4 h-100 d-flex flex-column justify-content-between">
          <div>
            <!-- Top Badges & Page Slug -->
            <div class="d-flex align-items-center justify-content-between mb-3">
              <div class="d-flex align-items-center gap-2">
                <span class="badge-page-slug">
                  <i class="bi bi-globe me-1"></i>
                  /{{ item.page === 'home' ? '' : item.page }}
                </span>
                <span v-if="item.page === 'home'" class="badge bg-warning-subtle text-warning-emphasis px-2.5 py-1 rounded-pill fs-8 fw-bold">
                  Primary Home
                </span>
              </div>

              <!-- Status Toggle Pill -->
              <button
                type="button"
                :class="['btn-status-toggle rounded-pill px-3 py-1 fs-8 fw-bold border-0', item.isActive ? 'is-active' : 'is-inactive']"
                :title="item.isActive ? 'Click to deactivate' : 'Click to activate'"
                @click="toggleActiveStatus(item)"
              >
                <i :class="item.isActive ? 'bi bi-check-circle-fill me-1' : 'bi bi-pause-circle me-1'"></i>
                {{ item.isActive ? 'Active' : 'Disabled' }}
              </button>
            </div>

            <!-- Page Title -->
            <h3 class="seo-card-title mb-1">
              {{ item.title }}
            </h3>
            <div class="d-flex align-items-center gap-2 mb-3">
              <span class="fs-8 fw-semibold" :class="getTitleHealthClass(item.title)">
                {{ item.title.length }} chars {{ getTitleHealthText(item.title) }}
              </span>
              <span class="text-muted fs-8">•</span>
              <span class="text-muted fs-8 text-truncate" style="max-width: 250px;">
                Canonical: {{ item.canonicalUrl || 'Auto / Default' }}
              </span>
            </div>

            <!-- Description -->
            <p class="seo-card-desc text-muted fs-7 mb-3 line-clamp-2">
              {{ item.description || 'No description provided yet.' }}
            </p>
            <div v-if="item.description" class="fs-8 mb-3" :class="getDescHealthClass(item.description)">
              {{ item.description.length }} chars {{ getDescHealthText(item.description) }}
            </div>

            <!-- Metadata Badges (Robots, OpenGraph, Schema) -->
            <div class="d-flex flex-wrap gap-2 mb-3">
              <span class="badge-tag">
                <i class="bi bi-robot me-1"></i> {{ item.robots || 'index, follow' }}
              </span>
              <span v-if="item.ogImage" class="badge-tag tag-og">
                <i class="bi bi-card-image me-1"></i> Social Image
              </span>
              <span v-if="item.structuredData" class="badge-tag tag-jsonld">
                <i class="bi bi-braces me-1"></i> JSON-LD
              </span>
              <span v-if="item.themeColor" class="badge-tag">
                <span class="color-swatch-dot me-1" :style="{ backgroundColor: item.themeColor }"></span>
                {{ item.themeColor }}
              </span>
            </div>
          </div>

          <!-- Card Actions Footer -->
          <div class="d-flex align-items-center justify-content-between pt-3 border-top mt-3">
            <button
              type="button"
              class="btn-preview-snippet text-decoration-none d-flex align-items-center gap-1.5 fs-7 fw-bold"
              @click="openPreviewModal(item)"
            >
              <i class="bi bi-eye"></i>
              <span>SERP & Social Preview</span>
            </button>

            <div class="d-flex align-items-center gap-2">
              <button
                type="button"
                class="btn btn-sm btn-outline-primary rounded-pill px-3"
                @click="openEditModal(item)"
              >
                <i class="bi bi-pencil me-1"></i> Edit
              </button>
              <button
                v-if="item.page !== 'home'"
                type="button"
                class="btn btn-sm btn-outline-danger rounded-circle p-1 px-2"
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
    <div v-else class="empty-state-card text-center p-5 rounded-4 border">
      <i class="bi bi-search fs-1 text-muted mb-3 d-block"></i>
      <h3 class="h5 fw-bold mb-1">No SEO configurations found</h3>
      <p class="text-muted fs-7 mb-4">
        {{ searchQuery ? 'Try adjusting your search criteria.' : 'Start adding custom SEO metadata for your portfolio pages.' }}
      </p>
      <button type="button" class="btn-primary-admin" @click="openAddModal">
        <i class="bi bi-plus-circle"></i>
        <span>Create First SEO Entry</span>
      </button>
    </div>

    <!-- Add / Edit SEO Modal -->
    <div
      v-if="isFormModalOpen"
      class="modal-backdrop-custom position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center z-50 p-3"
      @click.self="isFormModalOpen = false"
    >
      <div class="modal-card-custom p-4 p-md-5 rounded-4 shadow-lg w-100 position-relative modal-scrollable" style="max-width: 820px;">
        <button
          type="button"
          class="btn-close-modal position-absolute top-3 end-3"
          aria-label="Close"
          @click="isFormModalOpen = false"
        >
          <i class="bi bi-x-lg"></i>
        </button>

        <div class="d-flex align-items-center justify-content-between mb-3">
          <h3 class="modal-headline mb-0">
            {{ editingSeo.id ? `Edit SEO: /${editingSeo.page}` : 'Add Page SEO' }}
          </h3>
          <span class="badge bg-secondary-subtle text-secondary px-3 py-1 rounded-pill fs-8">
            {{ activeTab.toUpperCase() }}
          </span>
        </div>

        <!-- Modal Form Navigation Tabs -->
        <div class="modal-tabs d-flex gap-2 border-bottom mb-4 pb-2 overflow-x-auto">
          <button
            type="button"
            :class="['btn-modal-tab', { active: activeTab === 'general' }]"
            @click="activeTab = 'general'"
          >
            <i class="bi bi-google me-1"></i> General & Google SERP
          </button>
          <button
            type="button"
            :class="['btn-modal-tab', { active: activeTab === 'social' }]"
            @click="activeTab = 'social'"
          >
            <i class="bi bi-share me-1"></i> Social & OpenGraph
          </button>
          <button
            type="button"
            :class="['btn-modal-tab', { active: activeTab === 'advanced' }]"
            @click="activeTab = 'advanced'"
          >
            <i class="bi bi-code-slash me-1"></i> Schema & Advanced
          </button>
          <button
            type="button"
            :class="['btn-modal-tab', { active: activeTab === 'preview' }]"
            @click="activeTab = 'preview'"
          >
            <i class="bi bi-eye me-1"></i> Live Simulator
          </button>
        </div>

        <form @submit.prevent="handleSaveSeo">
          <!-- TAB 1: General & Google SERP -->
          <div v-show="activeTab === 'general'" class="d-flex flex-column gap-3">
            <div class="row g-3">
              <div class="col-md-6 col-12">
                <label class="form-label fw-bold fs-7">
                  Page Identifier / Route Slug *
                </label>
                <div class="input-group">
                  <span class="input-group-text fs-7">/</span>
                  <input
                    v-model="editingSeo.page"
                    type="text"
                    class="form-control"
                    placeholder="e.g. home, about, projects, contact"
                    :disabled="editingSeo.id !== undefined && editingSeo.page === 'home'"
                    required
                  />
                </div>
                <div class="form-text fs-8 text-muted">
                  Use "home" for the landing page or route slugs like "about", "projects", "services".
                </div>
              </div>

              <div class="col-md-6 col-12">
                <label class="form-label fw-bold fs-7">Robots Directive</label>
                <select v-model="editingSeo.robots" class="form-select">
                  <option value="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
                    Index & Follow (Recommended for Public)
                  </option>
                  <option value="index, follow">Standard (index, follow)</option>
                  <option value="noindex, follow">No Index, Follow links</option>
                  <option value="noindex, nofollow">Private (noindex, nofollow)</option>
                </select>
              </div>
            </div>

            <!-- Title Tag -->
            <div>
              <div class="d-flex align-items-center justify-content-between mb-1">
                <label class="form-label fw-bold fs-7 mb-0">Meta Title Tag *</label>
                <span class="fs-8 fw-semibold" :class="getTitleHealthClass(editingSeo.title || '')">
                  {{ (editingSeo.title || '').length }} / 60 characters
                </span>
              </div>
              <input
                v-model="editingSeo.title"
                type="text"
                class="form-control"
                placeholder="e.g. Leang Honghav | Lead Product Designer & Full-Stack UI Developer"
                required
              />
              <div class="form-text fs-8 text-muted">
                Appears in browser tabs and search engine headlines. Best kept between 50 and 60 characters.
              </div>
            </div>

            <!-- Description -->
            <div>
              <div class="d-flex align-items-center justify-content-between mb-1">
                <label class="form-label fw-bold fs-7 mb-0">Meta Description</label>
                <span class="fs-8 fw-semibold" :class="getDescHealthClass(editingSeo.description || '')">
                  {{ (editingSeo.description || '').length }} / 160 characters
                </span>
              </div>
              <textarea
                v-model="editingSeo.description"
                rows="3"
                class="form-control"
                placeholder="Summarize the page content for search engines..."
              ></textarea>
              <div class="form-text fs-8 text-muted">
                Summarizes page topic under search engine results. Recommended: 120-160 characters.
              </div>
            </div>

            <!-- Keywords & Author -->
            <div class="row g-3">
              <div class="col-md-7 col-12">
                <label class="form-label fw-bold fs-7">Keywords (Comma separated)</label>
                <input
                  v-model="editingSeo.keywords"
                  type="text"
                  class="form-control"
                  placeholder="e.g. Product Designer, UI/UX, Nuxt 3, Portfolio"
                />
              </div>

              <div class="col-md-5 col-12">
                <label class="form-label fw-bold fs-7">Author</label>
                <input
                  v-model="editingSeo.author"
                  type="text"
                  class="form-control"
                  placeholder="e.g. Leang Honghav"
                />
              </div>
            </div>

            <!-- Canonical URL -->
            <div>
              <label class="form-label fw-bold fs-7">Canonical URL</label>
              <input
                v-model="editingSeo.canonicalUrl"
                type="url"
                class="form-control"
                placeholder="https://portfolio.leanghonghav.site/page"
              />
              <div class="form-text fs-8 text-muted">
                Prevents duplicate content penalties by specifying the preferred URL.
              </div>
            </div>
          </div>

          <!-- TAB 2: Social & OpenGraph -->
          <div v-show="activeTab === 'social'" class="d-flex flex-column gap-3">
            <div class="alert alert-info py-2 px-3 rounded-3 fs-8 mb-2">
              <i class="bi bi-info-circle me-1"></i>
              Social meta tags control the title, snippet, and image preview shown when links are shared on LinkedIn, Twitter, Slack, and Facebook.
            </div>

            <div class="row g-3">
              <div class="col-md-8 col-12">
                <label class="form-label fw-bold fs-7">OpenGraph Title (og:title)</label>
                <input
                  v-model="editingSeo.ogTitle"
                  type="text"
                  class="form-control"
                  :placeholder="editingSeo.title || 'Defaults to Meta Title'"
                />
              </div>

              <div class="col-md-4 col-12">
                <label class="form-label fw-bold fs-7">OpenGraph Type (og:type)</label>
                <select v-model="editingSeo.ogType" class="form-select">
                  <option value="website">website</option>
                  <option value="profile">profile</option>
                  <option value="article">article</option>
                </select>
              </div>
            </div>

            <div>
              <label class="form-label fw-bold fs-7">OpenGraph Description (og:description)</label>
              <textarea
                v-model="editingSeo.ogDescription"
                rows="2"
                class="form-control"
                :placeholder="editingSeo.description || 'Defaults to Meta Description'"
              ></textarea>
            </div>

            <div>
              <label class="form-label fw-bold fs-7">OpenGraph Preview Image URL (og:image)</label>
              <input
                v-model="editingSeo.ogImage"
                type="text"
                class="form-control"
                placeholder="/images/hero/profile.webp or https://..."
              />
              <div v-if="editingSeo.ogImage" class="mt-2 p-2 border rounded-3 bg-light d-inline-flex align-items-center gap-2">
                <img :src="editingSeo.ogImage" alt="OG Preview" style="height: 48px; width: 80px; object-fit: cover; border-radius: 6px;" />
                <span class="fs-8 text-muted">Preview image loaded</span>
              </div>
            </div>

            <hr class="my-2" />

            <!-- Twitter Card specifics -->
            <div class="row g-3">
              <div class="col-md-4 col-12">
                <label class="form-label fw-bold fs-7">Twitter Card Type</label>
                <select v-model="editingSeo.twitterCard" class="form-select">
                  <option value="summary_large_image">summary_large_image (Large preview)</option>
                  <option value="summary">summary (Small thumbnail)</option>
                </select>
              </div>

              <div class="col-md-8 col-12">
                <label class="form-label fw-bold fs-7">Twitter Title</label>
                <input
                  v-model="editingSeo.twitterTitle"
                  type="text"
                  class="form-control"
                  :placeholder="editingSeo.ogTitle || editingSeo.title || 'Defaults to OG/Title'"
                />
              </div>
            </div>

            <div>
              <label class="form-label fw-bold fs-7">Twitter Description</label>
              <input
                v-model="editingSeo.twitterDescription"
                type="text"
                class="form-control"
                :placeholder="editingSeo.ogDescription || editingSeo.description || 'Defaults to OG/Description'"
              />
            </div>

            <div>
              <label class="form-label fw-bold fs-7">Twitter Image URL</label>
              <input
                v-model="editingSeo.twitterImage"
                type="text"
                class="form-control"
                :placeholder="editingSeo.ogImage || 'Defaults to OG Image'"
              />
            </div>
          </div>

          <!-- TAB 3: Schema & Advanced -->
          <div v-show="activeTab === 'advanced'" class="d-flex flex-column gap-3">
            <div class="row g-3 align-items-center">
              <div class="col-md-6 col-12">
                <label class="form-label fw-bold fs-7">Theme Color (Mobile browser bar)</label>
                <div class="input-group">
                  <input
                    v-model="editingSeo.themeColor"
                    type="text"
                    class="form-control"
                    placeholder="#0c0c0e"
                  />
                  <input
                    v-model="editingSeo.themeColor"
                    type="color"
                    class="form-control form-control-color"
                    title="Choose theme color"
                  />
                </div>
              </div>

              <div class="col-md-6 col-12 pt-3">
                <div class="form-check form-switch">
                  <input
                    id="isActiveCheck"
                    v-model="editingSeo.isActive"
                    class="form-check-input"
                    type="checkbox"
                  />
                  <label class="form-check-label fw-bold fs-7" for="isActiveCheck">
                    Active on public site
                  </label>
                </div>
                <div class="form-text fs-8 text-muted">
                  Toggle whether Nuxt should inject this SEO metadata into the HTML head.
                </div>
              </div>
            </div>

            <!-- Structured Data (JSON-LD) -->
            <div>
              <div class="d-flex align-items-center justify-content-between mb-1">
                <label class="form-label fw-bold fs-7 mb-0">Structured Data (Schema.org JSON-LD)</label>
                <div class="d-flex gap-1">
                  <button
                    type="button"
                    class="btn btn-sm btn-outline-secondary py-0 px-2 fs-8 rounded"
                    @click="applyPersonPreset"
                  >
                    Person Preset
                  </button>
                  <button
                    type="button"
                    class="btn btn-sm btn-outline-secondary py-0 px-2 fs-8 rounded"
                    @click="applyWebSitePreset"
                  >
                    WebSite Preset
                  </button>
                </div>
              </div>
              <textarea
                v-model="jsonLdInput"
                rows="6"
                class="form-control font-monospace fs-8"
                placeholder='{ "@context": "https://schema.org", "@type": "Person", "name": "Leang Honghav" }'
              ></textarea>
              <div v-if="jsonLdError" class="text-danger fs-8 mt-1">
                <i class="bi bi-exclamation-triangle me-1"></i> Invalid JSON: {{ jsonLdError }}
              </div>
            </div>

            <!-- Custom Meta Tags -->
            <div>
              <div class="d-flex align-items-center justify-content-between mb-2">
                <label class="form-label fw-bold fs-7 mb-0">Custom Meta Tags</label>
                <button
                  type="button"
                  class="btn btn-sm btn-outline-secondary rounded-pill py-0.5 px-3 fs-8"
                  @click="addCustomMetaTag"
                >
                  <i class="bi bi-plus"></i> Add Meta Tag
                </button>
              </div>

              <div v-if="editingSeo.metaTags && editingSeo.metaTags.length > 0" class="d-flex flex-column gap-2">
                <div
                  v-for="(tag, idx) in editingSeo.metaTags"
                  :key="idx"
                  class="d-flex align-items-center gap-2"
                >
                  <input
                    v-model="tag.name"
                    type="text"
                    class="form-control form-control-sm"
                    placeholder="name (e.g. theme-color)"
                    style="flex: 1;"
                  />
                  <input
                    v-model="tag.content"
                    type="text"
                    class="form-control form-control-sm"
                    placeholder="content value"
                    style="flex: 2;"
                  />
                  <button
                    type="button"
                    class="btn btn-sm btn-outline-danger p-1 px-2 rounded-circle"
                    @click="removeCustomMetaTag(idx)"
                  >
                    <i class="bi bi-x"></i>
                  </button>
                </div>
              </div>
              <div v-else class="text-muted fs-8 fst-italic">
                No custom meta tags added.
              </div>
            </div>
          </div>

          <!-- TAB 4: Live Simulator -->
          <div v-show="activeTab === 'preview'" class="d-flex flex-column gap-4">
            <!-- Google SERP Simulator -->
            <div>
              <h4 class="fs-7 fw-bold text-uppercase text-muted mb-2">
                <i class="bi bi-google me-1"></i> Google Search Result Simulator
              </h4>
              <div class="google-serp-preview p-4 rounded-3 border">
                <div class="serp-url text-muted fs-8 mb-1 d-flex align-items-center gap-1">
                  <span class="serp-favicon">🌐</span>
                  <span>portfolio.leanghonghav.site</span>
                  <span class="text-muted">› {{ editingSeo.page }}</span>
                </div>
                <div class="serp-title text-primary fw-medium fs-5 mb-1 cursor-pointer">
                  {{ editingSeo.title || 'Your Page Title Will Appear Here' }}
                </div>
                <div class="serp-snippet text-muted fs-7">
                  {{ editingSeo.description || 'Your meta description will appear here as the summary snippet under the blue title in Google Search results.' }}
                </div>
              </div>
            </div>

            <!-- Social Card Simulator -->
            <div>
              <h4 class="fs-7 fw-bold text-uppercase text-muted mb-2">
                <i class="bi bi-share me-1"></i> Social Sharing Card Simulator (Facebook / LinkedIn / Twitter)
              </h4>
              <div class="social-share-preview rounded-3 overflow-hidden border" style="max-width: 520px;">
                <div class="social-preview-img-container bg-dark text-center" style="height: 220px; overflow: hidden;">
                  <img
                    v-if="editingSeo.ogImage || editingSeo.twitterImage"
                    :src="editingSeo.ogImage || editingSeo.twitterImage"
                    alt="Social Card Preview"
                    style="width: 100%; height: 100%; object-fit: cover;"
                  />
                  <div v-else class="h-100 d-flex flex-column align-items-center justify-content-center text-white-50">
                    <i class="bi bi-image fs-1 mb-2"></i>
                    <span class="fs-8">No Social Card Image Provided</span>
                  </div>
                </div>
                <div class="p-3 bg-white border-top">
                  <div class="text-uppercase text-muted fs-8 fw-semibold mb-1">portfolio.leanghonghav.site</div>
                  <div class="fw-bold fs-6 text-dark mb-1">
                    {{ editingSeo.ogTitle || editingSeo.title || 'Your Page Title' }}
                  </div>
                  <div class="text-muted fs-8 line-clamp-2">
                    {{ editingSeo.ogDescription || editingSeo.description || 'Your page description will appear here on shared link previews.' }}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Form Actions Footer -->
          <div class="d-flex align-items-center justify-content-between mt-4 pt-3 border-top">
            <div class="d-flex align-items-center gap-2">
              <span v-if="activeTab !== 'preview'" class="fs-8 text-muted">
                Tip: Check the Live Simulator tab to view SERP preview.
              </span>
            </div>

            <div class="d-flex align-items-center gap-3">
              <button
                type="button"
                class="btn btn-secondary rounded-pill px-4"
                @click="isFormModalOpen = false"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="btn-primary-admin"
                :disabled="isSaving || !!jsonLdError"
              >
                <i v-if="isSaving" class="bi bi-arrow-repeat spin-icon"></i>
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
      class="modal-backdrop-custom position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center z-50 p-3"
      @click.self="isPreviewModalOpen = false"
    >
      <div class="modal-card-custom p-4 p-md-5 rounded-4 shadow-lg w-100 position-relative modal-scrollable" style="max-width: 680px;">
        <button
          type="button"
          class="btn-close-modal position-absolute top-3 end-3"
          aria-label="Close"
          @click="isPreviewModalOpen = false"
        >
          <i class="bi bi-x-lg"></i>
        </button>

        <h3 class="modal-headline mb-1">SERP & Social Preview</h3>
        <p class="text-muted fs-7 mb-4">
          Real-time simulation for <strong>/{{ previewItem.page }}</strong>
        </p>

        <!-- Google SERP -->
        <h4 class="fs-7 fw-bold text-uppercase text-muted mb-2">Google Search Result</h4>
        <div class="google-serp-preview p-4 rounded-3 border mb-4">
          <div class="serp-url text-muted fs-8 mb-1 d-flex align-items-center gap-1">
            <span class="serp-favicon">🌐</span>
            <span>portfolio.leanghonghav.site</span>
            <span class="text-muted">› {{ previewItem.page }}</span>
          </div>
          <div class="serp-title text-primary fw-medium fs-5 mb-1 cursor-pointer">
            {{ previewItem.title }}
          </div>
          <div class="serp-snippet text-muted fs-7">
            {{ previewItem.description || 'No description set.' }}
          </div>
        </div>

        <!-- Social Share Card -->
        <h4 class="fs-7 fw-bold text-uppercase text-muted mb-2">Social Sharing Card</h4>
        <div class="social-share-preview rounded-3 overflow-hidden border mb-4">
          <div class="social-preview-img-container bg-dark text-center" style="height: 220px; overflow: hidden;">
            <img
              v-if="previewItem.ogImage || previewItem.twitterImage"
              :src="previewItem.ogImage || previewItem.twitterImage"
              alt="OG Preview"
              style="width: 100%; height: 100%; object-fit: cover;"
            />
            <div v-else class="h-100 d-flex flex-column align-items-center justify-content-center text-white-50">
              <i class="bi bi-image fs-1 mb-2"></i>
              <span class="fs-8">No Social Card Image</span>
            </div>
          </div>
          <div class="p-3 bg-white border-top">
            <div class="text-uppercase text-muted fs-8 fw-semibold mb-1">portfolio.leanghonghav.site</div>
            <div class="fw-bold fs-6 text-dark mb-1">
              {{ previewItem.ogTitle || previewItem.title }}
            </div>
            <div class="text-muted fs-8 line-clamp-2">
              {{ previewItem.ogDescription || previewItem.description || 'No description provided.' }}
            </div>
          </div>
        </div>

        <div class="d-flex justify-content-end">
          <button
            type="button"
            class="btn btn-secondary rounded-pill px-4"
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
      class="toast-notification position-fixed bottom-4 end-4 z-50 p-3 rounded-3 shadow-lg d-flex align-items-center gap-2 text-white"
      :class="toastType === 'error' ? 'bg-danger' : 'bg-success'"
    >
      <i :class="toastType === 'error' ? 'bi bi-x-circle-fill' : 'bi bi-check-circle-fill'"></i>
      <span class="fw-medium fs-7">{{ toastMessage }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { usePortfolioApi } from '~/composables/usePortfolioApi'
import type { SeoContent, CustomMetaTag } from '~/model'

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
  } catch (err: any) {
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
  if (len >= 45 && len <= 65) return 'text-success'
  if (len > 0 && len < 45) return 'text-warning'
  if (len > 65) return 'text-danger'
  return 'text-muted'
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
  if (len >= 120 && len <= 165) return 'text-success'
  if (len > 0 && len < 120) return 'text-warning'
  if (len > 165) return 'text-danger'
  return 'text-muted'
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
  } catch (err: any) {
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
  } catch (err: any) {
    // Local fallback update for offline mode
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

<style scoped>
.page-headline {
  font-family: var(--ff-syne), 'Syne', sans-serif;
  font-weight: 800;
  font-size: 1.8rem;
}

.stat-mini-card {
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
}

:global(.dark) .stat-mini-card {
  background-color: #141419;
  border-color: #262630;
  color: #f1f1f5;
}

.stat-mini-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.bg-orange-subtle { background-color: rgba(231, 111, 43, 0.12); }
.text-orange { color: #e76f2b; }

.filter-bar {
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
}

:global(.dark) .filter-bar {
  background-color: #141419;
  border-color: #262630;
}

.btn-filter {
  background: none;
  border: 1px solid #e5e7eb;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.2s ease;
}

:global(.dark) .btn-filter {
  border-color: #374151;
  color: #9ca3af;
}

.btn-filter.active {
  background-color: #e76f2b;
  border-color: #e76f2b;
  color: #ffffff !important;
}

.seo-admin-card {
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.seo-admin-card:hover {
  border-color: #e76f2b;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);
}

:global(.dark) .seo-admin-card {
  background-color: #141419;
  border-color: #262630;
  color: #f1f1f5;
}

:global(.dark) .seo-admin-card:hover {
  border-color: #e76f2b;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}

.badge-page-slug {
  font-family: monospace;
  background-color: #f3f4f6;
  color: #111827;
  padding: 4px 10px;
  border-radius: 6px;
  font-weight: 700;
  font-size: 0.825rem;
}

:global(.dark) .badge-page-slug {
  background-color: #1f2937;
  color: #f9fafb;
}

.btn-status-toggle {
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-status-toggle.is-active {
  background-color: rgba(16, 185, 129, 0.12);
  color: #059669;
}

.btn-status-toggle.is-inactive {
  background-color: rgba(156, 163, 175, 0.15);
  color: #6b7280;
}

.seo-card-title {
  font-family: var(--ff-syne), 'Syne', sans-serif;
  font-weight: 700;
  font-size: 1.15rem;
}

.badge-tag {
  background-color: #f3f4f6;
  color: #4b5563;
  padding: 3px 8px;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
}

:global(.dark) .badge-tag {
  background-color: #1f2937;
  color: #d1d5db;
}

.badge-tag.tag-og {
  background-color: rgba(59, 130, 246, 0.12);
  color: #2563eb;
}

.badge-tag.tag-jsonld {
  background-color: rgba(139, 92, 246, 0.12);
  color: #7c3aed;
}

.color-swatch-dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 1px solid rgba(0, 0, 0, 0.15);
}

.btn-preview-snippet {
  background: none;
  border: none;
  color: #e76f2b;
  cursor: pointer;
  padding: 0;
}

.btn-preview-snippet:hover {
  text-decoration: underline !important;
}

/* Modal styling */
.modal-backdrop-custom {
  background-color: rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(4px);
}

.modal-card-custom {
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
}

:global(.dark) .modal-card-custom {
  background-color: #141419;
  border-color: #262630;
  color: #f1f1f5;
}

.modal-scrollable {
  max-height: 90vh;
  overflow-y: auto;
}

.modal-headline {
  font-family: var(--ff-syne), 'Syne', sans-serif;
  font-weight: 800;
  font-size: 1.45rem;
}

.btn-close-modal {
  background: none;
  border: none;
  font-size: 1.25rem;
  color: #9ca3af;
  cursor: pointer;
}

.btn-modal-tab {
  background: none;
  border: none;
  padding: 8px 16px;
  font-weight: 600;
  font-size: 0.85rem;
  color: #6b7280;
  border-bottom: 2px solid transparent;
  cursor: pointer;
  white-space: nowrap;
}

.btn-modal-tab.active {
  color: #e76f2b;
  border-bottom-color: #e76f2b;
}

/* Google SERP Preview Box */
.google-serp-preview {
  background-color: #ffffff;
  border: 1px solid #dfe1e5;
  box-shadow: 0 1px 6px rgba(32, 33, 36, 0.08);
  font-family: arial, sans-serif;
}

.serp-url {
  color: #202124;
}

.serp-title {
  color: #1a0dab !important;
}

.serp-title:hover {
  text-decoration: underline;
}

.serp-snippet {
  color: #4d5156;
  line-height: 1.58;
}

/* Social Share Preview */
.social-share-preview {
  background-color: #f0f2f5;
  border: 1px solid #dadde1;
}

.btn-primary-admin {
  background-color: #e76f2b;
  color: #ffffff;
  font-weight: 700;
  font-size: 0.875rem;
  padding: 10px 20px;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: none;
  box-shadow: 0 4px 14px rgba(231, 111, 43, 0.25);
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-primary-admin:hover:not(:disabled) {
  background-color: #d25a17;
  transform: translateY(-1px);
}

.btn-secondary-admin {
  background-color: #ffffff;
  color: #111827;
  font-weight: 700;
  font-size: 0.875rem;
  padding: 9px 18px;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 1px solid #e5e7eb;
  cursor: pointer;
  transition: all 0.2s ease;
}

:global(.dark) .btn-secondary-admin {
  background-color: #1f2937;
  color: #f9fafb;
  border-color: #374151;
}

.spin-icon {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  100% {
    transform: rotate(360deg);
  }
}

.fs-7 { font-size: 0.85rem; }
.fs-8 { font-size: 0.75rem; }

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Forms: Black text on white input background */
.form-control,
input,
textarea,
select {
  background-color: #ffffff !important;
  color: #000000 !important;
  border: 1.5px solid #d1d5db !important;
  font-weight: 500 !important;
}

.form-control:focus,
input:focus,
textarea:focus,
select:focus {
  background-color: #ffffff !important;
  color: #000000 !important;
  border-color: #e76f2b !important;
  box-shadow: 0 0 0 3px rgba(231, 111, 43, 0.25) !important;
}

.form-label {
  color: #111827;
}

:global(.dark) .form-label {
  color: #f9fafb !important;
}

.toast-notification {
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
</style>
