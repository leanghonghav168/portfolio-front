import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('work_experiences')
export class WorkExperienceEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100, default: '' })
  period: string;

  @Column({ type: 'varchar', length: 255, default: '' })
  company: string;

  @Column({ type: 'varchar', length: 150, default: '' })
  location: string;

  @Column({ type: 'varchar', length: 150, default: '' })
  role: string;

  @Column({ type: 'varchar', length: 100, default: 'Full-time' })
  type: string;

  @Column({ type: 'boolean', default: false })
  isCurrent: boolean;

  @Column({ type: 'text', default: '' })
  description: string;

  @Column({ type: 'jsonb', default: () => "'[]'" })
  highlights: string[];

  @Column({ type: 'jsonb', default: () => "'[]'" })
  skills: string[];

  @Column({ type: 'int', default: 0 })
  displayOrder: number;
}

