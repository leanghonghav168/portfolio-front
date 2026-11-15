import { CustomMetaTag } from '../../entities/seo.entity.js';

export class UpdateSeoDto {
  page?: string;
  title?: string;
  description?: string;
  keywords?: string;
  author?: string;
  robots?: string;
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: string;
  twitterCard?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  themeColor?: string;
  structuredData?: Record<string, any>;
  metaTags?: CustomMetaTag[];
  isActive?: boolean;
}
