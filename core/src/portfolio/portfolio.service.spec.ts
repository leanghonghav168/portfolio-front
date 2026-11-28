import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { PortfolioService } from './portfolio.service.js';
import {
  HeroProfileEntity,
  AboutMeEntity,
  SkillEntity,
  ProjectEntity,
  ServiceEntity,
  WorkExperienceEntity,
  EducationEntity,
  ContactInfoEntity,
  ContactMessageEntity,
} from '../entities/index.js';

// 1x1 transparent PNG
const SAMPLE_PNG_BASE64 =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
const SAMPLE_PNG_DATA_URI = `data:image/png;base64,${SAMPLE_PNG_BASE64}`;

describe('PortfolioService - Base64 Image Upload & About/Hero Integration', () => {
  let service: PortfolioService;
  let tempUploadDir: string;
  let originalUploadDirEnv: string | undefined;

  const createMockRepo = () => ({
    findOne: vi.fn(),
    find: vi.fn(),
    create: vi.fn((data) => ({ id: 1, ...data })),
    save: vi.fn((entity) => Promise.resolve(entity)),
    delete: vi.fn(),
  });

  let heroRepo: ReturnType<typeof createMockRepo>;
  let aboutRepo: ReturnType<typeof createMockRepo>;
  let skillRepo: ReturnType<typeof createMockRepo>;
  let projectRepo: ReturnType<typeof createMockRepo>;

  beforeEach(async () => {
    tempUploadDir = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-uploads-'));
    originalUploadDirEnv = process.env.UPLOAD_DIR;
    process.env.UPLOAD_DIR = tempUploadDir;

    heroRepo = createMockRepo();
    aboutRepo = createMockRepo();
    skillRepo = createMockRepo();
    projectRepo = createMockRepo();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PortfolioService,
        { provide: getRepositoryToken(HeroProfileEntity), useValue: heroRepo },
        { provide: getRepositoryToken(AboutMeEntity), useValue: aboutRepo },
        { provide: getRepositoryToken(SkillEntity), useValue: skillRepo },
        { provide: getRepositoryToken(ProjectEntity), useValue: projectRepo },
        { provide: getRepositoryToken(ServiceEntity), useValue: createMockRepo() },
        {
          provide: getRepositoryToken(WorkExperienceEntity),
          useValue: createMockRepo(),
        },
        { provide: getRepositoryToken(EducationEntity), useValue: createMockRepo() },
        { provide: getRepositoryToken(ContactInfoEntity), useValue: createMockRepo() },
        {
          provide: getRepositoryToken(ContactMessageEntity),
          useValue: createMockRepo(),
        },
      ],
    }).compile();

    service = module.get<PortfolioService>(PortfolioService);
  });

  afterEach(() => {
    if (originalUploadDirEnv === undefined) {
      delete process.env.UPLOAD_DIR;
    } else {
      process.env.UPLOAD_DIR = originalUploadDirEnv;
    }
    fs.rmSync(tempUploadDir, { recursive: true, force: true });
  });

  describe('uploadBase64Image', () => {
    it('should upload a Data URI PNG base64 image to disk and return URL metadata', async () => {
      const result = await service.uploadBase64Image({
        base64: SAMPLE_PNG_DATA_URI,
        fileName: 'avatar.png',
        folder: 'about',
      });

      expect(result.success).toBe(true);
      expect(result.mimeType).toBe('image/png');
      expect(result.extension).toBe('png');
      expect(result.fileName).toMatch(/^avatar-\d+-[a-f0-9]+\.png$/);
      expect(result.url).toBe(`/images/uploads/about/${result.fileName}`);
      expect(result.backendUrl).toBe(`/uploads/about/${result.fileName}`);
      expect(result.size).toBeGreaterThan(0);

      const savedPath = path.join(tempUploadDir, 'about', result.fileName);
      expect(fs.existsSync(savedPath)).toBe(true);
    });

    it('should accept a raw base64 string without data URI prefix and detect PNG from magic bytes', async () => {
      const result = await service.uploadBase64Image(SAMPLE_PNG_BASE64);

      expect(result.success).toBe(true);
      expect(result.mimeType).toBe('image/png');
      expect(result.extension).toBe('png');
      expect(result.url).toBe(`/images/uploads/${result.fileName}`);

      const savedPath = service.getUploadedFilePath(result.fileName);
      expect(fs.existsSync(savedPath)).toBe(true);
    });

    it('should throw BadRequestException when base64 input is empty', async () => {
      await expect(service.uploadBase64Image({ base64: '   ' })).rejects.toThrow(
        BadRequestException,
      );
    });

    it('should throw BadRequestException for non-image payloads', async () => {
      const textBase64 = Buffer.from('hello plain text').toString('base64');
      await expect(
        service.uploadBase64Image({ base64: `data:text/plain;base64,${textBase64}` }),
      ).rejects.toThrow(BadRequestException);
    });

    it('should throw NotFoundException when looking up a non-existent file', () => {
      expect(() => service.getUploadedFilePath('missing.png')).toThrow(
        NotFoundException,
      );
    });
  });

  describe('updateAboutMe with portraitImg base64', () => {
    it('should convert base64 portraitImg into a saved file URL before saving AboutMeEntity', async () => {
      aboutRepo.findOne.mockResolvedValue({
        id: 1,
        categoryTag: 'About Me',
        portraitImg: '/images/hero/profile.webp',
      });

      const updated = await service.updateAboutMe({
        portraitImg: SAMPLE_PNG_DATA_URI,
        bioText: 'Updated bio',
      });

      expect(updated.portraitImg).toMatch(
        /^\/images\/uploads\/about\/about-portrait-\d+-[a-f0-9]+\.png$/,
      );
      expect(updated.bioText).toBe('Updated bio');
      expect(aboutRepo.save).toHaveBeenCalledTimes(1);
    });

    it('should preserve regular URL paths in portraitImg untouched', async () => {
      aboutRepo.findOne.mockResolvedValue({
        id: 1,
        categoryTag: 'About Me',
        portraitImg: '/images/hero/profile.webp',
      });

      const updated = await service.updateAboutMe({
        portraitImg: '/images/about/new-portrait.webp',
      });

      expect(updated.portraitImg).toBe('/images/about/new-portrait.webp');
    });
  });

  describe('updateHeroProfile, createSkill, and createProject with base64', () => {
    it('should convert base64 portraitImg in updateHeroProfile', async () => {
      heroRepo.findOne.mockResolvedValue(null);

      const saved = await service.updateHeroProfile({
        firstName: 'Leang',
        lastName: 'Honghav',
        portraitImg: SAMPLE_PNG_DATA_URI,
      });

      expect(saved.portraitImg).toMatch(
        /^\/images\/uploads\/hero\/hero-portrait-\d+-[a-f0-9]+\.png$/,
      );
    });

    it('should convert base64 img in createSkill and createProject', async () => {
      const skill = await service.createSkill({
        name: 'TypeScript',
        img: SAMPLE_PNG_DATA_URI,
      });
      const project = await service.createProject({
        title: 'Demo',
        img: SAMPLE_PNG_BASE64,
      });

      expect(skill.img).toMatch(/^\/images\/uploads\/skills\/skill-icon-/);
      expect(project.img).toMatch(
        /^\/images\/uploads\/projects\/project-cover-/,
      );
    });
  });
});
