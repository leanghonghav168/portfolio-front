import {
  heroProfileData,
  aboutMeData,
  skillsData,
  projectsData,
  servicesData,
  workExperiencesData,
  educationsData,
  contactInfoData,
  seoContentsData,
} from '~/model'
import type {
  HeroProfile,
  AboutMe,
  Skill,
  Project,
  Service,
  WorkExperience,
  Education,
  ContactInfo,
  SeoContent,
  CreateSeoPayload,
  UpdateSeoPayload,
} from '~/model'

export interface PortfolioBundle {
  profile: HeroProfile
  about: AboutMe
  skills: Skill[]
  projects: Project[]
  services: Service[]
  workExperiences: WorkExperience[]
  educations: Education[]
  contact: ContactInfo
}

export interface ContactMessageItem {
  id: number
  name: string
  email: string
  phone?: string
  subject?: string
  message: string
  createdAt: string
  isRead: boolean
}

export interface ContactMessagePayload {
  name: string
  email: string
  phone?: string
  subject?: string
  message: string
}

export interface UploadImagePayload {
  base64: string
  fileName?: string
  folder?: string
}

export interface UploadImageResponse {
  success: boolean
  fileName: string
  originalName?: string
  mimeType: string
  extension: string
  size: number
  url: string
  backendUrl: string
}

export function usePortfolioApi() {
  const config = useRuntimeConfig()
  const apiBase = config.public.apiBase || 'http://localhost:3001/api'
  const authToken = useCookie<string | null>('auth_token')
  const getAuthHeaders = () => (authToken.value ? { Authorization: `Bearer ${authToken.value}` } : {})

  /**
   * Health check to know if PostgreSQL NestJS backend is online.
   */
  const checkBackendHealth = async (): Promise<boolean> => {
    try {
      const res = await $fetch<any>(`${apiBase}/portfolio/health`, { timeout: 2500 })
      return res?.status === 'ok'
    } catch {
      return false
    }
  }

  /**
   * Fetches the complete portfolio bundle from the NestJS PostgreSQL backend.
   * If the backend is unreachable (e.g. offline during local preview),
   * it falls back seamlessly to the static dataset.
   */
  const fetchPortfolioBundle = () => {
    return useAsyncData<PortfolioBundle>('portfolio-bundle', async () => {
      try {
        const res = await $fetch<any>(`${apiBase}/portfolio`, {
          timeout: 4000,
        })

        if (res && res.profile) {
          return {
            profile: res.profile,
            about: res.about || aboutMeData,
            skills: Array.isArray(res.skills) && res.skills.length > 0 ? res.skills : skillsData,
            projects: Array.isArray(res.projects) && res.projects.length > 0 ? res.projects : projectsData,
            services: Array.isArray(res.services) && res.services.length > 0 ? res.services : servicesData,
            workExperiences: Array.isArray(res.workExperiences) && res.workExperiences.length > 0 ? res.workExperiences : workExperiencesData,
            educations: Array.isArray(res.educations) && res.educations.length > 0 ? res.educations : educationsData,
            contact: res.contact || contactInfoData,
          }
        }
      } catch (err) {
        console.warn('Backend API unreachable, using static portfolio models:', err)
      }

      return {
        profile: heroProfileData,
        about: aboutMeData,
        skills: skillsData,
        projects: projectsData,
        services: servicesData,
        workExperiences: workExperiencesData,
        educations: educationsData,
        contact: contactInfoData,
      }
    })
  }

  /**
   * Visitor: Send message
   */
  const sendContactMessage = async (payload: ContactMessagePayload) => {
    return $fetch(`${apiBase}/portfolio/contact`, {
      method: 'POST',
      body: payload,
    })
  }

  /**
   * Admin: Inquiries list
   */
  const fetchMessages = async (): Promise<ContactMessageItem[]> => {
    try {
      const res = await $fetch<ContactMessageItem[]>(`${apiBase}/portfolio/messages`, { timeout: 3500 })
      return Array.isArray(res) ? res : []
    } catch (err) {
      console.warn('Backend offline, returning mock inquiries:', err)
      return [
        {
          id: 1,
          name: 'Sarah Jenkins',
          email: 'sarah.jenkins@fintechpartners.com',
          phone: '+1 415 890 2311',
          subject: 'UI/UX Design Partnership for Q1 2027',
          message:
            'Hello Leang, we loved your Basinik Finance case study! We have an enterprise banking dashboard re-architecture starting in January and would love to discuss a contract role with you.',
          createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
          isRead: false,
        },
        {
          id: 2,
          name: 'Marcus Weber',
          email: 'm.weber@nexum-digital.de',
          phone: '+49 176 5543 219',
          subject: 'Speaking invitation: Design Systems Summit Berlin',
          message:
            'Hi Leang, following your work on multi-brand tokens and Nuxt 3 component libraries, we would love to have you as a guest speaker on our panel in Berlin next month.',
          createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
          isRead: true,
        },
      ]
    }
  }

  const markMessageAsRead = async (id: number, isRead = true) => {
    try {
      return await $fetch(`${apiBase}/portfolio/messages/${id}/read`, {
        method: 'PATCH',
        body: { isRead },
      })
    } catch (err) {
      console.warn('Backend offline, simulated mark as read for #', id)
      return { id, isRead }
    }
  }

  const deleteMessage = async (id: number) => {
    try {
      return await $fetch(`${apiBase}/portfolio/messages/${id}`, {
        method: 'DELETE',
      })
    } catch (err) {
      console.warn('Backend offline, simulated delete for #', id)
      return { success: true }
    }
  }

  // ========================
  // ADMIN MUTATIONS
  // ========================
  const updateHero = async (data: Partial<HeroProfile>) => {
    return $fetch(`${apiBase}/portfolio/hero`, {
      method: 'PUT',
      body: data,
    })
  }

  const updateAbout = async (data: Partial<AboutMe>) => {
    return $fetch(`${apiBase}/portfolio/about`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: data,
    })
  }

  const uploadBase64Image = async (payload: UploadImagePayload): Promise<UploadImageResponse> => {
    return $fetch<UploadImageResponse>(`${apiBase}/portfolio/upload`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: payload,
    })
  }

  const saveProject = async (project: Partial<Project>) => {
    if (project.id) {
      return $fetch(`${apiBase}/portfolio/projects/${project.id}`, {
        method: 'PUT',
        body: project,
      })
    } else {
      return $fetch(`${apiBase}/portfolio/projects`, {
        method: 'POST',
        body: project,
      })
    }
  }

  const deleteProject = async (id: number) => {
    return $fetch(`${apiBase}/portfolio/projects/${id}`, {
      method: 'DELETE',
    })
  }

  const saveSkill = async (skill: Partial<Skill>) => {
    if (skill.id) {
      return $fetch(`${apiBase}/portfolio/skills/${skill.id}`, {
        method: 'PUT',
        body: skill,
      })
    } else {
      return $fetch(`${apiBase}/portfolio/skills`, {
        method: 'POST',
        body: skill,
      })
    }
  }

  const deleteSkill = async (id: number) => {
    return $fetch(`${apiBase}/portfolio/skills/${id}`, {
      method: 'DELETE',
    })
  }

  const saveService = async (service: Partial<Service>) => {
    if (service.id) {
      return $fetch(`${apiBase}/portfolio/services/${service.id}`, {
        method: 'PUT',
        body: service,
      })
    } else {
      return $fetch(`${apiBase}/portfolio/services`, {
        method: 'POST',
        body: service,
      })
    }
  }

  const deleteService = async (id: number) => {
    return $fetch(`${apiBase}/portfolio/services/${id}`, {
      method: 'DELETE',
    })
  }

  const saveWorkExperience = async (work: Partial<WorkExperience>) => {
    if (work.id) {
      return $fetch(`${apiBase}/portfolio/experiences/work/${work.id}`, {
        method: 'PUT',
        body: work,
      })
    } else {
      return $fetch(`${apiBase}/portfolio/experiences/work`, {
        method: 'POST',
        body: work,
      })
    }
  }

  const deleteWorkExperience = async (id: number) => {
    return $fetch(`${apiBase}/portfolio/experiences/work/${id}`, {
      method: 'DELETE',
    })
  }

  const saveEducation = async (edu: Partial<Education>) => {
    if (edu.id) {
      return $fetch(`${apiBase}/portfolio/experiences/education/${edu.id}`, {
        method: 'PUT',
        body: edu,
      })
    } else {
      return $fetch(`${apiBase}/portfolio/experiences/education`, {
        method: 'POST',
        body: edu,
      })
    }
  }

  const deleteEducation = async (id: number) => {
    return $fetch(`${apiBase}/portfolio/experiences/education/${id}`, {
      method: 'DELETE',
    })
  }

  // ========================
  // SEO CONTENT CRUD
  // ========================
  /**
   * Fetch all SEO records from backend API or return static fallback
   */
  const fetchSeoList = async (options?: { activeOnly?: boolean; search?: string }): Promise<SeoContent[]> => {
    try {
      const queryParams = new URLSearchParams()
      if (options?.activeOnly) queryParams.set('activeOnly', 'true')
      if (options?.search) queryParams.set('search', options.search)
      const qs = queryParams.toString() ? `?${queryParams.toString()}` : ''

      const res = await $fetch<SeoContent[]>(`${apiBase}/seo${qs}`, { timeout: 3500 })
      return Array.isArray(res) ? res : []
    } catch (err) {
      console.warn('Backend offline, returning static SEO entries:', err)
      let list = [...seoContentsData]
      if (options?.activeOnly) {
        list = list.filter((s) => s.isActive)
      }
      if (options?.search) {
        const term = options.search.toLowerCase()
        list = list.filter((s) => s.page.toLowerCase().includes(term) || s.title.toLowerCase().includes(term))
      }
      return list
    }
  }

  /**
   * Fetch a dictionary of active SEO records keyed by page slug
   */
  const fetchSeoBundle = async (): Promise<Record<string, SeoContent>> => {
    try {
      const res = await $fetch<Record<string, SeoContent>>(`${apiBase}/seo/bundle`, { timeout: 3500 })
      if (res && typeof res === 'object') return res
    } catch (err) {
      console.warn('Backend offline, building fallback SEO bundle:', err)
    }

    const bundle: Record<string, SeoContent> = {}
    for (const item of seoContentsData) {
      if (item.isActive) {
        bundle[item.page] = item
      }
    }
    return bundle
  }

  /**
   * Fetch single SEO record by page slug with optional fallback
   */
  const fetchSeoByPage = async (page: string, fallback = true): Promise<SeoContent | null> => {
    try {
      const res = await $fetch<SeoContent>(`${apiBase}/seo/page/${encodeURIComponent(page)}?fallback=${fallback}`, {
        timeout: 3500,
      })
      if (res && res.page) return res
    } catch (err) {
      console.warn(`Backend offline or page "${page}" not found, falling back to static dataset:`, err)
    }

    const normalized = page.trim().toLowerCase()
    const exact = seoContentsData.find((s) => s.page.toLowerCase() === normalized)
    if (exact) return exact

    if (fallback) {
      const fallbackItem = seoContentsData.find((s) => s.page === 'home' || s.page === 'default')
      return fallbackItem || null
    }

    return null
  }

  /**
   * Fetch single SEO record by numeric ID
   */
  const fetchSeoById = async (id: number): Promise<SeoContent | null> => {
    try {
      const res = await $fetch<SeoContent>(`${apiBase}/seo/${id}`, { timeout: 3500 })
      if (res && res.id) return res
    } catch (err) {
      console.warn(`Backend offline or SEO #${id} not found:`, err)
    }
    return seoContentsData.find((s) => s.id === id) || null
  }

  /**
   * Save (create or update) SEO record
   */
  const saveSeo = async (seo: Partial<SeoContent>): Promise<SeoContent> => {
    if (seo.id) {
      return $fetch<SeoContent>(`${apiBase}/seo/${seo.id}`, {
        method: 'PUT',
        body: seo,
      })
    } else {
      return $fetch<SeoContent>(`${apiBase}/seo`, {
        method: 'POST',
        body: seo,
      })
    }
  }

  /**
   * Upsert SEO record by page slug
   */
  const upsertSeoByPage = async (page: string, payload: UpdateSeoPayload): Promise<SeoContent> => {
    return $fetch<SeoContent>(`${apiBase}/seo/page/${encodeURIComponent(page)}`, {
      method: 'PUT',
      body: payload,
    })
  }

  /**
   * Delete SEO record by ID
   */
  const deleteSeo = async (id: number): Promise<{ success: boolean; message?: string }> => {
    return $fetch<{ success: boolean; message?: string }>(`${apiBase}/seo/${id}`, {
      method: 'DELETE',
    })
  }

  return {
    apiBase,
    checkBackendHealth,
    fetchPortfolioBundle,
    sendContactMessage,
    fetchMessages,
    markMessageAsRead,
    deleteMessage,
    updateHero,
    updateAbout,
    uploadBase64Image,
    saveProject,
    deleteProject,
    saveSkill,
    deleteSkill,
    saveService,
    deleteService,
    saveWorkExperience,
    deleteWorkExperience,
    saveEducation,
    deleteEducation,
    fetchSeoList,
    fetchSeoBundle,
    fetchSeoByPage,
    fetchSeoById,
    saveSeo,
    upsertSeoByPage,
    deleteSeo,
  }
}
