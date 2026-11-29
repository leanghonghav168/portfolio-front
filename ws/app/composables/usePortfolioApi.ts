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
  profile: HeroProfile | null
  about: AboutMe | null
  skills: Skill[]
  projects: Project[]
  services: Service[]
  workExperiences: WorkExperience[]
  educations: Education[]
  contact: ContactInfo | null
}

const createEmptyPortfolioBundle = (): PortfolioBundle => ({
  profile: null,
  about: null,
  skills: [],
  projects: [],
  services: [],
  workExperiences: [],
  educations: [],
  contact: null,
})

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
   * When offline or unconfigured, returns an empty bundle so the UI renders empty states cleanly.
   */
  const fetchPortfolioBundle = () => {
    return useAsyncData<PortfolioBundle>('portfolio-bundle', async () => {
      try {
        const res = await $fetch<any>(`${apiBase}/portfolio`, {
          timeout: 4000,
        })

        if (res && typeof res === 'object') {
          return {
            profile: res.profile || null,
            about: res.about || null,
            skills: Array.isArray(res.skills) ? res.skills : [],
            projects: Array.isArray(res.projects) ? res.projects : [],
            services: Array.isArray(res.services) ? res.services : [],
            workExperiences: Array.isArray(res.workExperiences) ? res.workExperiences : [],
            educations: Array.isArray(res.educations) ? res.educations : [],
            contact: res.contact || null,
          }
        }
      } catch (err) {
        console.warn('Backend API unreachable, returning empty portfolio state:', err)
      }

      return createEmptyPortfolioBundle()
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
      console.warn('Failed to fetch inquiries:', err)
      return []
    }
  }

  const markMessageAsRead = async (id: number, isRead = true) => {
    return $fetch(`${apiBase}/portfolio/messages/${id}/read`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: { isRead },
    })
  }

  const deleteMessage = async (id: number) => {
    return $fetch(`${apiBase}/portfolio/messages/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    })
  }

  // ========================
  // ADMIN MUTATIONS
  // ========================
  const updateHero = async (data: Partial<HeroProfile>) => {
    return $fetch(`${apiBase}/portfolio/hero`, {
      method: 'PUT',
      headers: getAuthHeaders(),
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

  const fetchContactInfo = async (): Promise<ContactInfo | null> => {
    try {
      const res = await $fetch<ContactInfo | null>(`${apiBase}/portfolio/contact`, { timeout: 3500 })
      return res && typeof res === 'object' ? res : null
    } catch (err) {
      console.warn('Failed to fetch contact info:', err)
      return null
    }
  }

  const updateContact = async (data: Partial<ContactInfo>): Promise<ContactInfo> => {
    return $fetch<ContactInfo>(`${apiBase}/portfolio/contact`, {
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
   * Fetch all SEO records from backend API (returns empty array when unavailable)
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
      console.warn('Failed to fetch SEO entries:', err)
      return []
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
      console.warn('Failed to fetch SEO bundle:', err)
    }
    return {}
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
      console.warn(`SEO page "${page}" not found or backend offline:`, err)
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
      console.warn(`SEO #${id} not found or backend offline:`, err)
    }
    return null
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
    fetchContactInfo,
    updateContact,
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
