<template>
  <main>
      <HeroSction :profile="portfolioData?.profile" />
      <SkillsSection :skills="portfolioData?.skills" />
      <AboutMeSection :about="portfolioData?.about" />
      <ProjectSection :projects="portfolioData?.projects" />
      <ServiceSection :services="portfolioData?.services" />
      <ExperienceSection
        :work-experiences="portfolioData?.workExperiences"
        :educations="portfolioData?.educations"
      />
      <ConnectSection :contact="portfolioData?.contact" />
  </main>
</template>

<script setup lang="ts">
import AboutMeSection from '~/components/home/AboutMeSection.vue';
import ConnectSection from '~/components/home/ConnectSection.vue';
import ExperienceSection from '~/components/home/ExperienceSection.vue';
import HeroSction from '~/components/home/HeroSction.vue';
import ProjectSection from '~/components/home/ProjectSection.vue';
import ServiceSection from '~/components/home/ServiceSection.vue';
import SkillsSection from '~/components/home/SkillsSection.vue';

import { usePortfolioApi } from '~/composables/usePortfolioApi';
import { siteMetaConfig } from '~/model'

const { fetchPortfolioBundle, fetchSeoByPage } = usePortfolioApi()
const { data: portfolioData } = await fetchPortfolioBundle()
const homeSeo = await fetchSeoByPage('home')

const { siteUrl } = siteMetaConfig

const defaultSeo = {
  title: 'Leang Honghav | Full-Stack Web Developer',

  description:
    'Leang Honghav is a Full-Stack Web Developer from Cambodia specializing in building modern, scalable web applications using Laravel, Nuxt.js, Next.js, NestJS, Vue.js, and TypeScript.',

  keywords: [
    'Leang Honghav',
    'Leang Honghav Portfolio',
    'Full-Stack Web Developer',
    'Web Developer Cambodia',
    'Cambodia Developer',
    'Laravel Developer',
    'Nuxt.js Developer',
    'Next.js Developer',
    'NestJS Developer',
    'Vue.js Developer',
    'TypeScript Developer',
    'E-commerce Development',
    'Loan Management System',
    'Web Application Development',
    'Software Engineer Cambodia'
  ].join(', '),

  author: 'Leang Honghav',
  creator: 'Leang Honghav',
  publisher: 'Leang Honghav',

  robots: 'index, follow',

  ogType: 'profile',
  ogTitle: 'Leang Honghav | Full-Stack Web Developer',
  ogDescription:
    'Explore the portfolio of Leang Honghav, a Full-Stack Web Developer building modern web applications, e-commerce platforms, and business management systems.',

  ogImage: '/images/og-portfolio.png',

  twitterCard: 'summary_large_image',
  twitterTitle: 'Leang Honghav | Full-Stack Web Developer',
  twitterDescription:
    'Full-Stack Web Developer specializing in Laravel, Nuxt.js, Next.js, NestJS, and modern web technologies.',

  twitterImage: '/images/og-portfolio.png'
}

const resolvedTitle = homeSeo?.title || defaultSeo.title
const resolvedDescription = homeSeo?.description || defaultSeo.description
const resolvedKeywords = homeSeo?.keywords || defaultSeo.keywords
const resolvedAuthor = homeSeo?.author || defaultSeo.author
const resolvedCreator = defaultSeo.creator || resolvedAuthor
const resolvedPublisher = defaultSeo.publisher || resolvedAuthor
const resolvedRobots = homeSeo?.robots || defaultSeo.robots
const resolvedOgType = (homeSeo?.ogType || defaultSeo.ogType) as 'profile' | 'website' | 'article'
const resolvedOgTitle = homeSeo?.ogTitle || defaultSeo.ogTitle || resolvedTitle
const resolvedOgDescription = homeSeo?.ogDescription || defaultSeo.ogDescription || resolvedDescription
const resolvedOgImage = homeSeo?.ogImage || defaultSeo.ogImage
const resolvedTwitterCard = (homeSeo?.twitterCard || defaultSeo.twitterCard) as 'summary' | 'summary_large_image' | 'app' | 'player'
const resolvedTwitterTitle = homeSeo?.twitterTitle || defaultSeo.twitterTitle || resolvedOgTitle
const resolvedTwitterDescription = homeSeo?.twitterDescription || defaultSeo.twitterDescription || resolvedOgDescription
const resolvedTwitterImage = homeSeo?.twitterImage || defaultSeo.twitterImage || resolvedOgImage
const resolvedCanonical = homeSeo?.canonicalUrl || siteUrl

useSeoMeta({
  title: resolvedTitle,
  description: resolvedDescription,

  author: resolvedAuthor,
  creator: resolvedCreator,
  publisher: resolvedPublisher,

  robots: resolvedRobots,
  themeColor: homeSeo?.themeColor || undefined,

  // Open Graph
  ogTitle: resolvedOgTitle,
  ogDescription: resolvedOgDescription,
  ogType: resolvedOgType,
  ogUrl: resolvedCanonical,
  ogImage: resolvedOgImage,
  ogImageSecureUrl: resolvedOgImage,
  ogImageType: 'image/png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: `${resolvedAuthor} - Full-Stack Web Developer`,
  ogSiteName: `${resolvedAuthor} Portfolio`,
  ogLocale: 'en_US',

  // Twitter / X
  twitterCard: resolvedTwitterCard,
  twitterTitle: resolvedTwitterTitle,
  twitterDescription: resolvedTwitterDescription,
  twitterImage: resolvedTwitterImage,
  twitterImageAlt: `${resolvedAuthor} Developer Portfolio`
})

const toAbsoluteUrl = (pathOrUrl?: string) => {
  if (!pathOrUrl) return undefined
  return /^https?:\/\//i.test(pathOrUrl)
    ? pathOrUrl
    : `${siteUrl}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`
}

const profile = portfolioData.value?.profile ?? null
const about = portfolioData.value?.about ?? null
const contact = portfolioData.value?.contact ?? null
const projects = portfolioData.value?.projects ?? []
const profileFullName = `${profile?.firstName || ''}${profile?.lastName || ''}`.trim()

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: profileFullName || resolvedAuthor,
      ...(profile?.firstName ? { givenName: profile.firstName.trim() } : {}),
      ...(profile?.lastName ? { familyName: profile.lastName.trim() } : {}),
      jobTitle: profile?.role || 'Full-Stack Web Developer',
      description: about?.bioText || resolvedDescription,
      url: siteUrl,
      ...(profile?.portraitImg ? { image: toAbsoluteUrl(profile.portraitImg) } : {}),
      ...(contact?.email ? { email: `mailto:${contact.email}` } : {}),
      nationality: 'Cambodian',
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'Cambodia'
      },
      sameAs: (profile?.socialLinks || []).map((s) => s.url),
      knowsAbout: [
        'Full-Stack Web Developer',
        'Laravel',
        'Nuxt.js',
        'Next.js',
        'NestJS',
        'Vue.js',
        'TypeScript',
        'E-commerce Development',
        'Loan Management System',
        'Web Application Development'
      ]
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: `${resolvedAuthor} Portfolio`,
      description: resolvedDescription,
      publisher: {
        '@id': `${siteUrl}/#person`
      },
      inLanguage: 'en-US'
    },
    {
      '@type': 'ProfilePage',
      '@id': `${siteUrl}/#profilepage`,
      url: siteUrl,
      name: resolvedTitle,
      isPartOf: {
        '@id': `${siteUrl}/#website`
      },
      about: {
        '@id': `${siteUrl}/#person`
      },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: toAbsoluteUrl(resolvedOgImage)
      }
    },
    {
      '@type': 'ItemList',
      name: 'Featured Projects & Case Studies',
      description: `Selected digital products, web applications, e-commerce platforms, and management systems engineered by ${resolvedAuthor}.`,
      itemListElement: projects.map((project, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'CreativeWork',
          name: project.title,
          description: project.description || project.subtitle,
          image: toAbsoluteUrl(project.img),
          keywords: project.techStack.join(', ')
        }
      }))
    }
  ]
}

type HttpEquivName =
  | 'content-security-policy'
  | 'content-type'
  | 'default-style'
  | 'x-ua-compatible'
  | 'refresh'
  | 'accept-ch'

type HeadMetaItem =
  | { name: string; content: string }
  | { property: string; content: string }
  | { 'http-equiv': HttpEquivName; content: string }

const customMetaTags: HeadMetaItem[] = [
  ...(resolvedKeywords ? [{ name: 'keywords', content: resolvedKeywords }] : []),
  ...(homeSeo?.metaTags ?? []).flatMap<HeadMetaItem>((tag) => {
    if (tag.name) return [{ name: tag.name, content: tag.content }]
    if (tag.property) return [{ property: tag.property, content: tag.content }]
    if (tag.httpEquiv) {
      return [{ 'http-equiv': tag.httpEquiv.toLowerCase() as HttpEquivName, content: tag.content }]
    }
    return []
  })
]

useHead({
  link: [
    { rel: 'canonical', href: resolvedCanonical },
    { rel: 'alternate', hreflang: 'en', href: siteUrl },
    { rel: 'alternate', hreflang: 'x-default', href: siteUrl }
  ],
  meta: customMetaTags,
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(homeSeo?.structuredData || structuredData)
    }
  ]
})
</script>
