import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

export interface CustomMetaTag {
  name?: string;
  property?: string;
  content: string;
  httpEquiv?: string;
}

@Entity('seo_contents')
export class SeoEntity {
  @PrimaryGeneratedColumn()
  id: number;

  /**
   * Unique identifier or route slug for the page (e.g. 'home', 'about', 'projects', 'services', 'contact', 'default')
   */
  @Index({ unique: true })
  @Column({ type: 'varchar', length: 100, unique: true })
  page: string;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'text', nullable: true })
  keywords?: string;

  @Column({ type: 'varchar', length: 150, nullable: true })
  author?: string;

  @Column({
    type: 'varchar',
    length: 255,
    default:
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  })
  robots: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  canonicalUrl?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  ogTitle?: string;

  @Column({ type: 'text', nullable: true })
  ogDescription?: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  ogImage?: string;

  @Column({ type: 'varchar', length: 50, default: 'website' })
  ogType: string;

  @Column({ type: 'varchar', length: 50, default: 'summary_large_image' })
  twitterCard: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  twitterTitle?: string;

  @Column({ type: 'text', nullable: true })
  twitterDescription?: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  twitterImage?: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  themeColor?: string;

  @Column({ type: 'jsonb', nullable: true })
  structuredData?: Record<string, any>;

  @Column({ type: 'jsonb', default: () => "'[]'" })
  metaTags: CustomMetaTag[];

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
