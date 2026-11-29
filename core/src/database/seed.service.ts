import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from '../entities/index.js';
import { hashPassword } from '../auth/jwt.util.js';

@Injectable()
export class SeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,
  ) {}

  async onApplicationBootstrap(): Promise<void> {
    try {
      await this.seedIfEmpty();
    } catch (err: any) {
      this.logger.warn(`Seed check skipped or failed: ${err.message}`);
    }
  }

  async seedIfEmpty(): Promise<void> {
    await this.seedAdminIfEmpty();
  }

  async seedAdminIfEmpty(): Promise<void> {
    const userCount = await this.userRepo.count();
    if (userCount === 0) {
      const adminEmail = (
        process.env.ADMIN_EMAIL ?? 'admin@portfolio.com'
      )
        .trim()
        .toLowerCase();
      const adminPassword = process.env.ADMIN_PASSWORD ?? 'admin123';

      this.logger.log('Seeding initial admin account...');
      const admin = this.userRepo.create({
        email: adminEmail,
        password: hashPassword(adminPassword),
        name: 'Portfolio Admin',
        role: 'admin',
        isActive: true,
      });
      await this.userRepo.save(admin);
      this.logger.log(`✓ Initial admin user seeded: ${adminEmail}`);
    }
  }
}
