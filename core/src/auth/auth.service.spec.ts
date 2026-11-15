import { describe, it, expect, beforeEach, vi } from 'vitest';
import { UnauthorizedException, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service.js';
import { UserEntity } from '../entities/user.entity.js';
import { hashPassword, verifyPassword, signJwt, verifyJwt } from './jwt.util.js';

describe('AuthService & JwtUtil', () => {
  let service: AuthService;
  let userRepo: Partial<Record<keyof Repository<UserEntity>, any>>;
  let configService: Partial<ConfigService>;

  const rawPassword = 'testpassword123';
  const hashedPassword = hashPassword(rawPassword);

  const mockUser: UserEntity = {
    id: 1,
    email: 'admin@test.com',
    password: hashedPassword,
    name: 'Admin User',
    role: 'admin',
    isActive: true,
    lastLoginAt: undefined,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(() => {
    userRepo = {
      findOne: vi.fn(),
      count: vi.fn(),
      create: vi.fn((dto) => Object.assign(new UserEntity(), dto)),
      save: vi.fn((entity) => Promise.resolve(Object.assign({ id: entity.id ?? 1 }, entity))),
    };

    configService = {
      get: vi.fn((key: string) => {
        if (key === 'JWT_SECRET') return 'test-jwt-secret-key-1234567890';
        if (key === 'ADMIN_EMAIL') return 'admin@portfolio.com';
        if (key === 'ADMIN_PASSWORD') return 'admin123';
        return undefined;
      }),
    };

    service = new AuthService(
      userRepo as Repository<UserEntity>,
      configService as ConfigService,
    );
  });

  describe('JWT and Password Utils', () => {
    it('should hash and verify passwords properly', () => {
      const hash = hashPassword('mySecretPass');
      expect(hash).toContain(':');
      expect(verifyPassword('mySecretPass', hash)).toBe(true);
      expect(verifyPassword('wrongPass', hash)).toBe(false);
    });

    it('should sign and verify valid JWTs', () => {
      const secret = 'test-secret';
      const token = signJwt({ sub: 1, email: 'test@example.com', name: 'Test', role: 'admin' }, secret, 3600);
      expect(typeof token).toBe('string');
      expect(token.split('.')).toHaveLength(3);

      const decoded = verifyJwt(token, secret);
      expect(decoded.sub).toBe(1);
      expect(decoded.email).toBe('test@example.com');
      expect(decoded.role).toBe('admin');
    });

    it('should reject tampered or invalid JWTs', () => {
      const secret = 'test-secret';
      const token = signJwt({ sub: 1, email: 'test@example.com', name: 'Test', role: 'admin' }, secret, 3600);
      const tampered = token.slice(0, -5) + 'abcde';

      expect(() => verifyJwt(tampered, secret)).toThrow();
    });

    it('should reject expired JWTs', () => {
      const secret = 'test-secret';
      const token = signJwt({ sub: 1, email: 'test@example.com', name: 'Test', role: 'admin' }, secret, -10);
      expect(() => verifyJwt(token, secret)).toThrow('Token has expired');
    });
  });

  describe('validateUser', () => {
    it('should validate and return active user on correct credentials', async () => {
      userRepo.findOne = vi.fn().mockResolvedValue(Object.assign({}, mockUser));

      const user = await service.validateUser('admin@test.com', rawPassword);
      expect(user).toBeDefined();
      expect(user.id).toBe(1);
    });

    it('should throw UnauthorizedException on wrong password', async () => {
      userRepo.findOne = vi.fn().mockResolvedValue(Object.assign({}, mockUser));

      await expect(
        service.validateUser('admin@test.com', 'wrongpassword'),
      ).rejects.toThrow(UnauthorizedException);
    });

    it('should throw UnauthorizedException if user not found', async () => {
      userRepo.findOne = vi.fn().mockResolvedValue(null);

      await expect(
        service.validateUser('unknown@test.com', rawPassword),
      ).rejects.toThrow(UnauthorizedException);
    });

    it('should throw UnauthorizedException if user is inactive', async () => {
      userRepo.findOne = vi.fn().mockResolvedValue(Object.assign({}, mockUser, { isActive: false }));

      await expect(
        service.validateUser('admin@test.com', rawPassword),
      ).rejects.toThrow(UnauthorizedException);
    });
  });

  describe('login', () => {
    it('should return access token and user metadata', async () => {
      userRepo.findOne = vi.fn().mockResolvedValue(Object.assign({}, mockUser));

      const res = await service.login({ email: 'admin@test.com', password: rawPassword });
      expect(res.accessToken).toBeDefined();
      expect(res.user.email).toBe('admin@test.com');
      expect(res.user.id).toBe(1);
      expect(userRepo.save).toHaveBeenCalled();
    });
  });

  describe('getProfile', () => {
    it('should return user profile without password', async () => {
      userRepo.findOne = vi.fn().mockResolvedValue(Object.assign({}, mockUser));

      const profile = await service.getProfile(1);
      expect(profile.id).toBe(1);
      expect(profile.email).toBe('admin@test.com');
      expect((profile as any).password).toBeUndefined();
    });

    it('should throw NotFoundException if user not found', async () => {
      userRepo.findOne = vi.fn().mockResolvedValue(null);
      await expect(service.getProfile(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('seedAdminIfEmpty', () => {
    it('should create admin user if count is 0', async () => {
      userRepo.count = vi.fn().mockResolvedValue(0);

      await service.seedAdminIfEmpty();
      expect(userRepo.create).toHaveBeenCalled();
      expect(userRepo.save).toHaveBeenCalled();
    });

    it('should skip seeding if users already exist', async () => {
      userRepo.count = vi.fn().mockResolvedValue(1);

      await service.seedAdminIfEmpty();
      expect(userRepo.create).not.toHaveBeenCalled();
    });
  });
});
