import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('educations')
export class EducationEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100, default: '' })
  period: string;

  @Column({ type: 'varchar', length: 255, default: '' })
  institution: string;

  @Column({ type: 'varchar', length: 150, default: '' })
  location: string;

  @Column({ type: 'varchar', length: 150, default: '' })
  degree: string;

  @Column({ type: 'text', default: '' })
  description: string;

  @Column({ type: 'jsonb', default: () => "'[]'" })
  skills: string[];

  @Column({ type: 'int', default: 0 })
  displayOrder: number;
}

