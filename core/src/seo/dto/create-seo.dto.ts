import { CustomMetaTag } from '../../entities/seo.entity.js';

export class CreateSeoDto {
  /**
   * Unique page identifier or route slug (e.g. 'home', 'about', 'projects', 'services', 'contact', 'default')
   */
  page: string;

  /**
   * Primary title tag for the page
   */
  title: string;

  /**
   * Meta description for search engines
   */
  description?: string;

  /**
   * Comma-separated list of keywords or key phrases
   */
  keywords?: string;

  /**
   * Page or site author
   */
  author?: string;

  /**
   * Robots directive (e.g. 'index, follow')
   */
  robots?: string;

  /**
   * Canonical URL for search engine deduplication
   */
  canonicalUrl?: string;

  /**
   * OpenGraph title for social media sharing
   */
  ogTitle?: string;

  /**
   * OpenGraph description
   */
  ogDescription?: string;

  /**
   * OpenGraph preview image URL
   */
  ogImage?: string;

  /**
   * OpenGraph type ('website', 'article', 'profile')
   */
  ogType?: string;

  /**
   * Twitter card format ('summary', 'summary_large_image')
   */
  twitterCard?: string;

  /**
   * Twitter title
   */
  twitterTitle?: string;

  /**
   * Twitter description
   */
  twitterDescription?: string;

  /**
   * Twitter card image URL
   */
  twitterImage?: string;

  /**
   * Theme color hex or rgb string for mobile address bar
   */
  themeColor?: string;

  /**
   * JSON-LD schema / structured data (Schema.org)
   */
  structuredData?: Record<string, any>;

  /**
   * Additional custom meta tags
   */
  metaTags?: CustomMetaTag[];

  /**
   * Whether this SEO record is currently active
   */
  isActive?: boolean;
}
