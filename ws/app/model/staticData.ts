/**
 * ============================================================================
 * Site Navigation & Base Configuration
 * Location: app/model/staticData.ts
 * ============================================================================
 */

import type { NavItem, SiteMetaConfig } from './types'

/**
 * Global Site Base Configuration
 */
export const siteMetaConfig: SiteMetaConfig = {
  siteUrl: 'https://portfolio.leanghonghav.site',
  title: '',
  description: '',
  keywords: '',
  author: '',
  ogImage: '',
  twitterHandle: ''
}

/**
 * Top Navigation Items
 */
export const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Me', href: '/#about' },
  { label: 'Portfolio', href: '/#portfolio' },
  { label: 'Services', href: '/#services' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '#contact' }
]
