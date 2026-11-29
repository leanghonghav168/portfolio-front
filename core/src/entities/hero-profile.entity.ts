import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export interface SocialLinkDto {
  name: string;
  url: string;
  icon: string;
  ariaLabel?: string;
}

@Entity('hero_profiles')
export class HeroProfileEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100, default: '' })
  firstName: string;

  @Column({ type: 'varchar', length: 100, default: '' })
  lastName: string;

  @Column({ type: 'varchar', length: 150, default: '' })
  greeting: string;

  @Column({ type: 'varchar', length: 255, default: '' })
  role: string;

  @Column({ type: 'varchar', length: 50, default: '' })
  clientsCount: string;

  @Column({ type: 'varchar', length: 500, default: '' })
  portraitImg: string;

  @Column({ type: 'varchar', length: 255, default: '#contact' })
  talkCtaUrl: string;

  @Column({ type: 'varchar', length: 255, default: '#projects' })
  projectCtaUrl: string;

  @Column({ type: 'jsonb', default: () => "'[]'" })
  socialLinks: SocialLinkDto[];
}

