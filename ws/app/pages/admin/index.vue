<template>
  <div>
    <!-- Welcome Header Banner -->
    <div class="bg-gradient-to-br from-[#e76f2b]/12 to-[#f39c12]/5 dark:from-[#e76f2b]/18 dark:to-[#14141a]/60 border border-[#e76f2b]/20 dark:border-[#e76f2b]/25 p-6 lg:p-10 rounded-2xl mb-6 relative overflow-hidden">
      <div class="grid grid-cols-1 lg:grid-cols-12 items-center relative z-2 gap-4">
        <div class="col-span-1 lg:col-span-8">
          <div class="flex items-center gap-2 mb-2">
            <span class="w-2 h-2 rounded-full bg-[#e76f2b] inline-block shadow-[0_0_8px_#e76f2b]"></span>
            <span class="uppercase tracking-wider font-bold text-[0.85rem] text-[#92400e] dark:text-[#fbbf24]">
              Portfolio Command Center
            </span>
          </div>
          <h1 class="font-[var(--ff-syne)] font-extrabold text-[clamp(1.8rem,3.2vw,2.5rem)] mb-2">
            Welcome back, <span class="text-[#ff6b00]">{{ profileData?.firstName || 'Admin' }}</span> 👋
          </h1>
          <p class="text-[0.95rem] max-w-[620px] text-[#6b7280] dark:text-[#9ca3af] mb-0">
            Manage your projects, live availability, technical skills, and incoming client inquiries from one central dashboard.
          </p>
        </div>

        <div class="col-span-1 lg:col-span-4 flex flex-wrap lg:justify-end gap-2">
          <NuxtLink
            to="/admin/projects"
            class="bg-gradient-to-br from-[#e76f2b] to-[#f39c12] text-white! font-bold text-[0.875rem] px-5 py-2.5 rounded-[10px] inline-flex items-center gap-2 border-0 shadow-[0_4px_14px_rgba(231,111,43,0.25)] transition-all duration-200 hover:opacity-95 hover:-translate-y-px no-underline"
          >
            <i class="bi bi-plus-lg"></i>
            <span>Add Project</span>
          </NuxtLink>
          <NuxtLink
            to="/admin/profile"
            class="bg-white dark:bg-[#1b1b22] text-[#111114] dark:text-white font-bold text-[0.875rem] px-5 py-2.5 rounded-[10px] inline-flex items-center gap-2 border border-[#e5e7eb] dark:border-[#2b2b36] transition-all duration-200 hover:border-[#e76f2b] hover:text-[#e76f2b] no-underline"
          >
            <i class="bi bi-pencil-square"></i>
            <span>Edit Profile</span>
          </NuxtLink>
          <NuxtLink
            to="/admin/seo"
            class="bg-white dark:bg-[#1b1b22] text-[#111114] dark:text-white font-bold text-[0.875rem] px-5 py-2.5 rounded-[10px] inline-flex items-center gap-2 border border-[#e5e7eb] dark:border-[#2b2b36] transition-all duration-200 hover:border-[#e76f2b] hover:text-[#e76f2b] no-underline"
          >
            <i class="bi bi-globe-americas"></i>
            <span>SEO Manager</span>
          </NuxtLink>
        </div>
      </div>
      <!-- Background Graphic Glow -->
      <div
        class="absolute -right-[50px] -bottom-[50px] w-[250px] h-[250px] rounded-full bg-[radial-gradient(circle,rgba(231,111,43,0.3)_0%,transparent_70%)] blur-[40px] pointer-events-none"
        aria-hidden="true"
      ></div>
    </div>

    <!-- Quick Metrics Cards Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6 mb-10">
      <!-- Total Projects Metric -->
      <div class="bg-white dark:bg-[#121217] border border-[#e5e7eb] dark:border-[#22222a] p-6 rounded-2xl h-full flex flex-col justify-between transition-all duration-250 hover:-translate-y-[3px] hover:shadow-[0_10px_25px_rgba(0,0,0,0.08)] hover:border-black dark:hover:border-white dark:hover:shadow-[0_10px_25px_rgba(255,255,255,0.04)]">
        <div class="flex items-center justify-between mb-4">
          <span class="w-11 h-11 rounded-xl flex items-center justify-center text-xl bg-black dark:bg-white text-white dark:text-black transition-colors duration-200">
            <i class="bi bi-folder-fill"></i>
          </span>
          <span class="text-[0.75rem] text-black dark:text-white bg-[#f3f4f6] dark:bg-[#1e1e26] border border-[#e5e7eb] dark:border-[#2b2b38] px-2.5 py-[3px] rounded-full font-bold">Live</span>
        </div>
        <div>
          <h2 class="font-[var(--ff-syne)] font-extrabold text-[2.2rem] text-black dark:text-white mb-1">{{ portfolioData?.projects?.length || 0 }}</h2>
          <span class="text-[0.85rem] text-[#6b7280] dark:text-[#9ca3af] font-semibold">Showcase Projects</span>
        </div>
        <NuxtLink
          to="/admin/projects"
          class="text-[0.82rem] font-bold text-[#111827] dark:text-[#e5e7eb] hover:text-black dark:hover:text-white transition-all duration-200 mt-4 pt-2 border-t border-[#e5e7eb] dark:border-[#22222a] flex items-center justify-between no-underline"
        >
          <span>Manage Projects</span>
          <i class="bi bi-arrow-right"></i>
        </NuxtLink>
      </div>

      <!-- Skills Metric -->
      <div class="bg-white dark:bg-[#121217] border border-[#e5e7eb] dark:border-[#22222a] p-6 rounded-2xl h-full flex flex-col justify-between transition-all duration-250 hover:-translate-y-[3px] hover:shadow-[0_10px_25px_rgba(0,0,0,0.08)] hover:border-black dark:hover:border-white dark:hover:shadow-[0_10px_25px_rgba(255,255,255,0.04)]">
        <div class="flex items-center justify-between mb-4">
          <span class="w-11 h-11 rounded-xl flex items-center justify-center text-xl bg-black dark:bg-white text-white dark:text-black transition-colors duration-200">
            <i class="bi bi-cpu-fill"></i>
          </span>
          <span class="text-[0.75rem] text-black dark:text-white bg-[#f3f4f6] dark:bg-[#1e1e26] border border-[#e5e7eb] dark:border-[#2b2b38] px-2.5 py-[3px] rounded-full font-bold">Active</span>
        </div>
        <div>
          <h2 class="font-[var(--ff-syne)] font-extrabold text-[2.2rem] text-black dark:text-white mb-1">{{ portfolioData?.skills?.length || 0 }}</h2>
          <span class="text-[0.85rem] text-[#6b7280] dark:text-[#9ca3af] font-semibold">Technical Skills</span>
        </div>
        <NuxtLink
          to="/admin/skills"
          class="text-[0.82rem] font-bold text-[#111827] dark:text-[#e5e7eb] hover:text-black dark:hover:text-white transition-all duration-200 mt-4 pt-2 border-t border-[#e5e7eb] dark:border-[#22222a] flex items-center justify-between no-underline"
        >
          <span>Edit Tech Stack</span>
          <i class="bi bi-arrow-right"></i>
        </NuxtLink>
      </div>

      <!-- Experience Milestones -->
      <div class="bg-white dark:bg-[#121217] border border-[#e5e7eb] dark:border-[#22222a] p-6 rounded-2xl h-full flex flex-col justify-between transition-all duration-250 hover:-translate-y-[3px] hover:shadow-[0_10px_25px_rgba(0,0,0,0.08)] hover:border-black dark:hover:border-white dark:hover:shadow-[0_10px_25px_rgba(255,255,255,0.04)]">
        <div class="flex items-center justify-between mb-4">
          <span class="w-11 h-11 rounded-xl flex items-center justify-center text-xl bg-black dark:bg-white text-white dark:text-black transition-colors duration-200">
            <i class="bi bi-briefcase-fill"></i>
          </span>
          <span class="text-[0.75rem] text-black dark:text-white bg-[#f3f4f6] dark:bg-[#1e1e26] border border-[#e5e7eb] dark:border-[#2b2b38] px-2.5 py-[3px] rounded-full font-bold">Timeline</span>
        </div>
        <div>
          <h2 class="font-[var(--ff-syne)] font-extrabold text-[2.2rem] text-black dark:text-white mb-1">
            {{ (portfolioData?.workExperiences?.length || 0) + (portfolioData?.educations?.length || 0) }}
          </h2>
          <span class="text-[0.85rem] text-[#6b7280] dark:text-[#9ca3af] font-semibold">Career Milestones</span>
        </div>
        <NuxtLink
          to="/admin/experience"
          class="text-[0.82rem] font-bold text-[#111827] dark:text-[#e5e7eb] hover:text-black dark:hover:text-white transition-all duration-200 mt-4 pt-2 border-t border-[#e5e7eb] dark:border-[#22222a] flex items-center justify-between no-underline"
        >
          <span>View Timeline</span>
          <i class="bi bi-arrow-right"></i>
        </NuxtLink>
      </div>

      <!-- Inquiries Metric -->
      <div class="bg-white dark:bg-[#121217] border border-[#e5e7eb] dark:border-[#22222a] p-6 rounded-2xl h-full flex flex-col justify-between transition-all duration-250 hover:-translate-y-[3px] hover:shadow-[0_10px_25px_rgba(0,0,0,0.08)] hover:border-black dark:hover:border-white dark:hover:shadow-[0_10px_25px_rgba(255,255,255,0.04)]">
        <div class="flex items-center justify-between mb-4">
          <span class="w-11 h-11 rounded-xl flex items-center justify-center text-xl bg-black dark:bg-white text-white dark:text-black transition-colors duration-200">
            <i class="bi bi-envelope-fill"></i>
          </span>
          <span
            v-if="unreadCount > 0"
            class="text-[0.75rem] font-bold bg-black dark:bg-white text-white dark:text-black px-2.5 py-[3px] rounded-full border border-black dark:border-white"
          >
            {{ unreadCount }} New
          </span>
          <span v-else class="text-[0.75rem] text-black dark:text-white bg-[#f3f4f6] dark:bg-[#1e1e26] border border-[#e5e7eb] dark:border-[#2b2b38] px-2.5 py-[3px] rounded-full font-bold">All Read</span>
        </div>
        <div>
          <h2 class="font-[var(--ff-syne)] font-extrabold text-[2.2rem] text-black dark:text-white mb-1">{{ messagesList.length }}</h2>
          <span class="text-[0.85rem] text-[#6b7280] dark:text-[#9ca3af] font-semibold">Client Inquiries</span>
        </div>
        <NuxtLink
          to="/admin/messages"
          class="text-[0.82rem] font-bold text-[#111827] dark:text-[#e5e7eb] hover:text-black dark:hover:text-white transition-all duration-200 mt-4 pt-2 border-t border-[#e5e7eb] dark:border-[#22222a] flex items-center justify-between no-underline"
        >
          <span>Open Inbox</span>
          <i class="bi bi-arrow-right"></i>
        </NuxtLink>
      </div>
    </div>

    <!-- Main Content Section: Projects & Inquiries Side by Side -->
    <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-10">
      <!-- Left Column: Featured Projects Showcase -->
      <div class="col-span-1 xl:col-span-7">
        <div class="bg-white dark:bg-[#121217] border border-[#e5e7eb] dark:border-[#22222a] p-6 rounded-2xl h-full">
          <div class="flex items-center justify-between mb-6">
            <div>
              <h3 class="font-[var(--ff-syne)] font-bold text-[1.25rem] mb-1">Portfolio Projects</h3>
              <p class="text-[0.85rem] text-[#6b7280] dark:text-[#9ca3af] mb-0">Active projects visible on the public showcase</p>
            </div>
            <NuxtLink to="/admin/projects" class="text-[0.82rem] font-bold text-[#e76f2b] inline-flex items-center gap-1 no-underline hover:underline">
              <span>View All</span>
              <i class="bi bi-arrow-right"></i>
            </NuxtLink>
          </div>

          <!-- Project List Rows -->
          <div v-if="!(portfolioData?.projects || []).length" class="text-center py-10 text-[#6b7280] dark:text-[#9ca3af]">
            <i class="bi bi-folder2-open text-3xl block mb-2"></i>
            <p class="mb-2">No projects published yet.</p>
            <NuxtLink to="/admin/projects" class="text-[#e76f2b] font-bold text-sm no-underline hover:underline">
              Add your first project
            </NuxtLink>
          </div>

          <div v-else class="flex flex-col gap-3">
            <div
              v-for="project in (portfolioData?.projects || []).slice(0, 4)"
              :key="project.id"
              class="bg-[#f9fafb] dark:bg-[#17171d] border border-[#f3f4f6] dark:border-[#23232c] transition-all duration-200 hover:border-[#e76f2b] hover:translate-x-[2px] p-3 rounded-xl flex items-center justify-between gap-3"
            >
              <div class="flex items-center gap-3 min-w-0">
                <img
                  v-if="project.img"
                  :src="project.img"
                  :alt="project.title"
                  class="w-[52px] h-[52px] object-cover rounded-lg shrink-0"
                />
                <div
                  v-else
                  class="w-[52px] h-[52px] rounded-lg shrink-0 bg-[#e5e7eb] dark:bg-[#23232c] flex items-center justify-center text-[#9ca3af]"
                >
                  <i class="bi bi-image"></i>
                </div>
                <div class="min-w-0">
                  <h4 class="font-[var(--ff-syne)] font-bold text-[0.95rem] mb-1 truncate">{{ project.title }}</h4>
                  <div class="flex flex-wrap gap-1 items-center">
                    <span
                      v-for="(cat, cIdx) in (project.categoryTags || []).slice(0, 2)"
                      :key="cIdx"
                      class="text-[0.65rem] font-bold px-1.5 py-0.5 rounded bg-[#e5e7eb] dark:bg-[#272733] text-[#374151] dark:text-[#d1d5db]"
                    >
                      {{ cat }}
                    </span>
                    <span v-if="project.client" class="text-[#6b7280] dark:text-[#9ca3af] text-[0.75rem] ml-1 hidden sm:inline">
                      • {{ project.client }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- Quick Link Actions -->
              <div class="flex items-center gap-2 shrink-0">
                <a
                  v-if="project.demoUrl"
                  :href="project.demoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="w-[34px] h-[34px] rounded-full border border-[#e5e7eb] dark:border-[#2b2b36] flex items-center justify-center text-[#4b5563] dark:text-[#9ca3af] no-underline transition-all duration-200 hover:bg-[#e76f2b] hover:text-white hover:border-[#e76f2b]"
                  title="Live Demo"
                >
                  <i class="bi bi-box-arrow-up-right"></i>
                </a>
                <NuxtLink
                  to="/admin/projects"
                  class="w-[34px] h-[34px] rounded-full border border-[#e5e7eb] dark:border-[#2b2b36] flex items-center justify-center text-[#4b5563] dark:text-[#9ca3af] no-underline transition-all duration-200 hover:bg-[#e76f2b] hover:text-white hover:border-[#e76f2b]"
                  title="Edit in Projects Manager"
                >
                  <i class="bi bi-pencil"></i>
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Recent Inquiries / Messages -->
      <div class="col-span-1 xl:col-span-5">
        <div class="bg-white dark:bg-[#121217] border border-[#e5e7eb] dark:border-[#22222a] p-6 rounded-2xl h-full">
          <div class="flex items-center justify-between mb-6">
            <div>
              <h3 class="font-[var(--ff-syne)] font-bold text-[1.25rem] mb-1">Recent Inquiries</h3>
              <p class="text-[0.85rem] text-[#6b7280] dark:text-[#9ca3af] mb-0">Messages submitted via contact form</p>
            </div>
            <NuxtLink to="/admin/messages" class="text-[0.82rem] font-bold text-[#e76f2b] inline-flex items-center gap-1 no-underline hover:underline">
              <span>Inbox</span>
              <i class="bi bi-arrow-right"></i>
            </NuxtLink>
          </div>

          <!-- Messages Mini List -->
          <div v-if="messagesList.length === 0" class="text-center py-10 text-[#6b7280] dark:text-[#9ca3af]">
            <i class="bi bi-inbox text-3xl block mb-2"></i>
            <p class="mb-0">No inquiries received yet.</p>
          </div>

          <div v-else class="flex flex-col gap-3">
            <div
              v-for="msg in messagesList.slice(0, 4)"
              :key="msg.id"
              :class="[
                'p-3 rounded-xl cursor-pointer transition-all duration-200 border border-[#f3f4f6] dark:border-[#23232c] hover:border-[#e76f2b] hover:translate-x-[2px]',
                !msg.isRead
                  ? 'border-l-[3px] border-l-[#e76f2b] bg-[#e76f2b]/5'
                  : 'bg-[#f9fafb] dark:bg-[#17171d]'
              ]"
              @click="openMessageDetail(msg)"
            >
              <div class="flex items-center justify-between mb-1">
                <span class="font-bold truncate">{{ msg.name }}</span>
                <span class="text-[#6b7280] dark:text-[#9ca3af] text-[0.75rem]">{{ formatTime(msg.createdAt) }}</span>
              </div>
              <p class="mb-1 font-semibold text-[0.85rem] truncate text-[#111827] dark:text-[#f3f4f6]">{{ msg.subject || 'No Subject' }}</p>
              <p class="text-[#6b7280] dark:text-[#9ca3af] text-[0.75rem] mb-0 truncate">{{ msg.message }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Profile & Availability Bar -->
    <div class="bg-white dark:bg-[#121217] border border-[#e5e7eb] dark:border-[#22222a] p-6 rounded-2xl mb-6">
      <div class="grid grid-cols-1 md:grid-cols-12 items-center justify-between gap-4">
        <div v-if="profileData" class="col-span-1 md:col-span-7 flex items-center gap-3">
          <img
            v-if="profileData.portraitImg"
            :src="profileData.portraitImg"
            alt="Profile Portrait"
            class="rounded-full w-[50px] h-[50px] object-cover border-2 border-[#e76f2b] shrink-0"
          />
          <div
            v-else
            class="rounded-full w-[50px] h-[50px] border-2 border-[#e76f2b] bg-[#f3f4f6] dark:bg-[#1e1e26] flex items-center justify-center text-[#9ca3af] shrink-0"
          >
            <i class="bi bi-person-fill text-xl"></i>
          </div>
          <div>
            <h4 class="mb-1 font-bold text-base">{{ profileData.firstName }} {{ profileData.lastName }}</h4>
            <p class="text-[#6b7280] dark:text-[#9ca3af] text-[0.85rem] mb-0">
              {{ profileData.role || 'Role not set' }}<span v-if="profileData.clientsCount"> • {{ profileData.clientsCount }} Worldwide Clients</span>
            </p>
          </div>
        </div>
        <div v-else class="col-span-1 md:col-span-7 flex items-center gap-3">
          <div class="rounded-full w-[50px] h-[50px] border border-dashed border-[#d1d5db] dark:border-[#374151] flex items-center justify-center text-[#9ca3af] shrink-0">
            <i class="bi bi-person text-xl"></i>
          </div>
          <div>
            <h4 class="mb-1 font-bold text-base">Profile Not Configured</h4>
            <p class="text-[#6b7280] dark:text-[#9ca3af] text-[0.85rem] mb-0">
              Add your name, role, and portrait in <NuxtLink to="/admin/profile" class="text-[#e76f2b] font-semibold no-underline hover:underline">Profile &amp; About</NuxtLink>.
            </p>
          </div>
        </div>

        <div class="col-span-1 md:col-span-5 flex items-center md:justify-end gap-3">
          <div class="flex items-center gap-2">
            <span class="text-[0.85rem] font-semibold">Availability:</span>
            <span
              :class="[
                'text-[0.75rem] font-bold px-2.5 py-1 rounded-full',
                isAvailable
                  ? 'bg-[#d1fae5] dark:bg-[#064e3b]/30 text-[#065f46] dark:text-[#34d399]'
                  : 'bg-[#fee2e2] text-[#991b1b]'
              ]"
            >
              {{ isAvailable ? 'Available for Work' : 'Currently Booked' }}
            </span>
          </div>
          <button
            type="button"
            class="bg-[#e76f2b] text-white font-bold text-xs rounded-full px-3 py-1.5 border-0 cursor-pointer hover:opacity-90 transition-opacity"
            @click="toggleAvailability"
          >
            {{ isAvailable ? 'Mark Busy' : 'Mark Available' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Interactive Message Detail Modal -->
    <div
      v-if="selectedMessage"
      class="fixed inset-0 bg-black/65 backdrop-blur-xs flex items-center justify-center z-50 p-4"
      @click.self="selectedMessage = null"
    >
      <div class="max-w-[620px] bg-white dark:bg-[#141419] border border-[#e5e7eb] dark:border-[#262630] dark:text-[#f1f1f5] p-6 md:p-10 rounded-2xl shadow-xl w-full relative">
        <button
          type="button"
          class="bg-transparent border-0 text-xl text-[#9ca3af] hover:text-[#111827] dark:hover:text-white cursor-pointer absolute top-4 right-4"
          aria-label="Close modal"
          @click="selectedMessage = null"
        >
          <i class="bi bi-x-lg"></i>
        </button>

        <div class="flex items-center gap-2 mb-4">
          <span class="bg-[#f59e0b]/15 text-[#b45309] dark:text-[#fbbf24] rounded-full px-2.5 py-1 text-[0.75rem] font-bold">
            Client Inquiry #{{ selectedMessage.id }}
          </span>
          <span class="text-[#6b7280] dark:text-[#9ca3af] text-[0.75rem]">• {{ formatTime(selectedMessage.createdAt) }}</span>
        </div>

        <h3 class="mb-4 font-bold text-xl">{{ selectedMessage.subject || 'Direct Inquiry' }}</h3>

        <div class="bg-[#f9fafb] dark:bg-[#1a1a22] p-3 rounded-xl mb-6">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[0.85rem]">
            <div>
              <span class="text-[#6b7280] dark:text-[#9ca3af] block text-[0.75rem]">Sender Name:</span>
              <strong class="block">{{ selectedMessage.name }}</strong>
            </div>
            <div>
              <span class="text-[#6b7280] dark:text-[#9ca3af] block text-[0.75rem]">Email Address:</span>
              <a :href="`mailto:${selectedMessage.email}`" class="no-underline text-[#ff6b00] font-bold">
                {{ selectedMessage.email }}
              </a>
            </div>
            <div v-if="selectedMessage.phone" class="sm:col-span-2 mt-2">
              <span class="text-[#6b7280] dark:text-[#9ca3af] block text-[0.75rem]">Phone Number:</span>
              <span>{{ selectedMessage.phone }}</span>
            </div>
          </div>
        </div>

        <div class="mb-6">
          <span class="text-[#6b7280] dark:text-[#9ca3af] text-[0.75rem] block mb-1 uppercase font-bold">Message Content:</span>
          <div class="bg-[#f3f4f6] dark:bg-[#1e1e28] whitespace-pre-wrap leading-relaxed p-3 rounded-xl text-base">
            {{ selectedMessage.message }}
          </div>
        </div>

        <div class="flex items-center justify-between pt-4 border-t border-[#e5e7eb] dark:border-[#262630]">
          <a
            :href="`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(selectedMessage.subject || 'Portfolio Inquiry')}`"
            class="bg-gradient-to-br from-[#e76f2b] to-[#f39c12] text-white! font-bold text-[0.875rem] px-5 py-2.5 rounded-[10px] inline-flex items-center gap-2 border-0 shadow-[0_4px_14px_rgba(231,111,43,0.25)] no-underline"
          >
            <i class="bi bi-reply-fill"></i>
            <span>Reply via Email</span>
          </a>

          <button
            type="button"
            class="border border-[#6b7280] text-[#4b5563] dark:text-[#d1d5db] hover:bg-[#6b7280] hover:text-white rounded-full px-4 py-1.5 text-sm font-semibold bg-transparent cursor-pointer transition-colors"
            @click="selectedMessage = null"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { usePortfolioApi, type ContactMessageItem } from '~/composables/usePortfolioApi'

definePageMeta({
  layout: 'admin'
})

const { fetchPortfolioBundle, fetchMessages, markMessageAsRead, updateAbout } = usePortfolioApi()

const { data: portfolioData, refresh } = await fetchPortfolioBundle()

const messagesList = ref<ContactMessageItem[]>([])
const selectedMessage = ref<ContactMessageItem | null>(null)

const profileData = computed(() => {
  return portfolioData.value?.profile || null
})

const isAvailable = computed(() => {
  return portfolioData.value?.about?.isAvailableForWork ?? false
})

const unreadCount = computed(() => {
  return messagesList.value.filter(m => !m.isRead).length
})

const loadMessages = async () => {
  messagesList.value = await fetchMessages()
}

onMounted(() => {
  loadMessages()
})

const toggleAvailability = async () => {
  const newState = !isAvailable.value
  try {
    await updateAbout({ isAvailableForWork: newState })
    await refresh()
  } catch (err) {
    console.warn('Unable to update availability:', err)
  }
}

const openMessageDetail = (msg: ContactMessageItem) => {
  selectedMessage.value = msg
  if (!msg.isRead) {
    msg.isRead = true
    markMessageAsRead(msg.id, true)
  }
}

const formatTime = (isoString?: string) => {
  if (!isoString) return ''
  const date = new Date(isoString)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
</script>
