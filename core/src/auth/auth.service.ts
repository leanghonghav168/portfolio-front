import {
  Injectable,
  UnauthorizedException,
  NotFoundException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { UserEntity } from '../entities/index.js';
import { LoginDto, AuthResponseDto } from './dto/login.dto.js';
import {
  hashPassword,
  verifyPassword,
  signJwt,
  verifyJwt,
  JwtPayload,
} from './jwt.util.js';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  private readonly jwtSecret: string;

  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,
    private readonly config: ConfigService,
  ) {
    this.jwtSecret =
      this.config.get<string>('JWT_SECRET') ??
      'portfolio-super-secret-jwt-key-2027-change-in-production';
  }

  /**
   * Validate user credentials
   */
  async validateUser(email: string, password: string): Promise<UserEntity> {
    if (!email || !password) {
      throw new UnauthorizedException('Email and password are required');
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await this.userRepo.findOne({
      where: { email: normalizedEmail },
    });

    if (!user || !user.isActive) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const isMatch = verifyPassword(password, user.password);
    if (!isMatch) {
      throw new UnauthorizedException('Invalid email or password');
    }

    return user;
  }

  /**
   * Authenticate user and issue JWT
   */
  async login(dto: LoginDto): Promise<AuthResponseDto> {
    const user = await this.validateUser(dto.email, dto.password);

    // Update last login timestamp
    user.lastLoginAt = new Date();
    await this.userRepo.save(user);

    const payload = {
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };

    const accessToken = signJwt(payload, this.jwtSecret);

    return {
      accessToken,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    };
  }

  /**
   * Verify an incoming JWT and return its payload
   */
  verifyToken(token: string): JwtPayload {
    try {
      return verifyJwt(token, this.jwtSecret);
    } catch (err: any) {
      throw new UnauthorizedException(err.message || 'Invalid or expired token');
    }
  }

  /**
   * Get user profile by user ID
   */
  async getProfile(userId: number) {
    const user = await this.userRepo.findOne({
      where: { id: userId },
    });

    if (!user || !user.isActive) {
      throw new NotFoundException('User not found or inactive');
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      lastLoginAt: user.lastLoginAt,
      createdAt: user.createdAt,
    };
  }

  /**
   * Seed default admin account if user table is empty
   */
  async seedAdminIfEmpty(): Promise<void> {
    const count = await this.userRepo.count();
    if (count === 0) {
      const defaultEmail = (
        this.config.get<string>('ADMIN_EMAIL') ?? 'admin@portfolio.com'
      ).toLowerCase();
      const defaultPassword =
        this.config.get<string>('ADMIN_PASSWORD') ?? 'admin123';

      const adminUser = this.userRepo.create({
        email: defaultEmail,
        password: hashPassword(defaultPassword),
        name: 'Portfolio Admin',
        role: 'admin',
        isActive: true,
      });

      await this.userRepo.save(adminUser);
      this.logger.log(
        `✓ Seeded initial admin account: ${defaultEmail} (password: ${defaultPassword})`,
      );
    }
  }
}
