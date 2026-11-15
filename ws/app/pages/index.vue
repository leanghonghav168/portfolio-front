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
import {
  siteMetaConfig,
  heroProfileData,
  aboutMeData,
  contactInfoData,
  projectsData
} from '~/model'

const { fetchPortfolioBundle, fetchSeoByPage } = usePortfolioApi()
const { data: portfolioData } = await fetchPortfolioBundle()
const homeSeo = await fetchSeoByPage('home')

const { siteUrl, title, description, keywords, author, ogImage, twitterHandle } = siteMetaConfig
const resolvedTitle = homeSeo?.title || title
const resolvedDescription = homeSeo?.description || description
const resolvedKeywords = homeSeo?.keywords || keywords
const resolvedAuthor = homeSeo?.author || author
const resolvedRobots = homeSeo?.robots || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
const resolvedOgTitle = homeSeo?.ogTitle || resolvedTitle
const resolvedOgDescription = homeSeo?.ogDescription || resolvedDescription
const resolvedOgImage = homeSeo?.ogImage || ogImage
const resolvedTwitterCard = (homeSeo?.twitterCard as any) || 'summary_large_image'
const resolvedTwitterTitle = homeSeo?.twitterTitle || resolvedOgTitle
const resolvedTwitterDescription = homeSeo?.twitterDescription || resolvedOgDescription
const resolvedTwitterImage = homeSeo?.twitterImage || resolvedOgImage
const resolvedCanonical = homeSeo?.canonicalUrl || siteUrl

useSeoMeta({
  title: resolvedTitle,
  description: resolvedDescription,
  keywords: resolvedKeywords,
  author: resolvedAuthor,
  creator: resolvedAuthor,
  publisher: resolvedAuthor,
  robots: resolvedRobots,
  
  // Open Graph
  ogTitle: resolvedOgTitle,
  ogDescription: resolvedOgDescription,
  ogType: (homeSeo?.ogType as any) || 'profile',
  ogUrl: siteUrl,
  ogImage: resolvedOgImage,
  ogImageSecureUrl: resolvedOgImage,
  ogImageType: 'image/png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: `${resolvedTitle} Portfolio`,
  ogSiteName: `${resolvedAuthor} Portfolio`,
  ogLocale: 'en_US',

  // Twitter / X
  twitterCard: resolvedTwitterCard,
  twitterTitle: resolvedTwitterTitle,
  twitterDescription: resolvedTwitterDescription,
  twitterImage: resolvedTwitterImage,
  twitterImageAlt: resolvedTitle,
  twitterCreator: twitterHandle,
  twitterSite: twitterHandle
})

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: `${heroProfileData.firstName}${heroProfileData.lastName}`.trim(),
      givenName: heroProfileData.firstName.trim(),
      familyName: heroProfileData.lastName.trim(),
      jobTitle: heroProfileData.role,
      description: aboutMeData.bioText,
      url: siteUrl,
      image: `${siteUrl}${heroProfileData.portraitImg}`,
      email: `mailto:${contactInfoData.email}`,
      nationality: 'German',
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'Germany'
      },
      sameAs: heroProfileData.socialLinks.map((s) => s.url),
      knowsAbout: [
        'Product Design',
        'UI/UX Design',
        'Design Systems',
        'Frontend Development',
        'Vue.js',
        'Nuxt 3',
        'Figma',
        'Tailwind CSS',
        'TypeScript',
        'Accessibility (WCAG)',
        'Responsive Web Design'
      ]
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: `${resolvedAuthor} Portfolio`,
      description:
        `Official personal portfolio of ${resolvedAuthor}, showcasing product design projects, client work, web applications, and UI/UX services.`,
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
        url: resolvedOgImage
      }
    },
    {
      '@type': 'ItemList',
      name: 'Featured Projects & Case Studies',
      description: `Selected digital products, finance applications, and dashboards designed and engineered by ${resolvedAuthor}.`,
      itemListElement: projectsData.map((project, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'CreativeWork',
          name: project.title,
          description: project.description || project.subtitle,
          image: `${siteUrl}${project.img}`,
          keywords: project.techStack.join(', ')
        }
      }))
    }
  ]
}

useHead({
  link: [
    { rel: 'canonical', href: resolvedCanonical },
    { rel: 'alternate', hreflang: 'en', href: siteUrl },
    { rel: 'alternate', hreflang: 'x-default', href: siteUrl }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(homeSeo?.structuredData || structuredData)
    }
  ]
})
</script>
