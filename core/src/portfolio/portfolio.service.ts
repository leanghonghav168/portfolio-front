import {
  Injectable,
  NotFoundException,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'node:fs';
import * as path from 'node:path';
import * as crypto from 'node:crypto';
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
import { CreateContactMessageDto } from './dto/create-contact-message.dto.js';
import { UploadImageDto, UploadImageResult } from './dto/upload-image.dto.js';

@Injectable()
export class PortfolioService {
  constructor(
    @InjectRepository(HeroProfileEntity)
    private readonly heroRepo: Repository<HeroProfileEntity>,
    @InjectRepository(AboutMeEntity)
    private readonly aboutRepo: Repository<AboutMeEntity>,
    @InjectRepository(SkillEntity)
    private readonly skillRepo: Repository<SkillEntity>,
    @InjectRepository(ProjectEntity)
    private readonly projectRepo: Repository<ProjectEntity>,
    @InjectRepository(ServiceEntity)
    private readonly serviceRepo: Repository<ServiceEntity>,
    @InjectRepository(WorkExperienceEntity)
    private readonly workRepo: Repository<WorkExperienceEntity>,
    @InjectRepository(EducationEntity)
    private readonly eduRepo: Repository<EducationEntity>,
    @InjectRepository(ContactInfoEntity)
    private readonly contactRepo: Repository<ContactInfoEntity>,
    @InjectRepository(ContactMessageEntity)
    private readonly messageRepo: Repository<ContactMessageEntity>,
  ) {}

  // ========================
  // HERO PROFILE
  // ========================
  async getHeroProfile(): Promise<HeroProfileEntity | null> {
    return this.heroRepo.findOne({
      where: {},
      order: { id: 'ASC' },
    });
  }

  async updateHeroProfile(data: Partial<HeroProfileEntity>): Promise<HeroProfileEntity> {
    const payload: Partial<HeroProfileEntity> = { ...data };
    if (payload.portraitImg) {
      payload.portraitImg = await this.resolveImageUrl(
        payload.portraitImg,
        'hero',
        'hero-portrait',
      );
    }

    let profile = await this.getHeroProfile();
    if (!profile) {
      profile = this.heroRepo.create(payload);
    } else {
      Object.assign(profile, payload);
    }
    return this.heroRepo.save(profile);
  }

  // ========================
  // ABOUT ME
  // ========================
  async getAboutMe(): Promise<AboutMeEntity | null> {
    return this.aboutRepo.findOne({
      where: {},
      order: { id: 'ASC' },
    });
  }

  async updateAboutMe(data: Partial<AboutMeEntity>): Promise<AboutMeEntity> {
    const payload: Partial<AboutMeEntity> = { ...data };
    if (payload.portraitImg) {
      payload.portraitImg = await this.resolveImageUrl(
        payload.portraitImg,
        'about',
        'about-portrait',
      );
    }

    let about = await this.getAboutMe();
    if (!about) {
      about = this.aboutRepo.create(payload);
    } else {
      Object.assign(about, payload);
    }
    return this.aboutRepo.save(about);
  }

  // ========================
  // SKILLS
  // ========================
  async getSkills(): Promise<SkillEntity[]> {
    return this.skillRepo.find({
      order: { displayOrder: 'ASC', id: 'ASC' },
    });
  }

  async createSkill(data: Partial<SkillEntity>): Promise<SkillEntity> {
    const payload: Partial<SkillEntity> = { ...data };
    if (payload.img) {
      payload.img = await this.resolveImageUrl(
        payload.img,
        'skills',
        'skill-icon',
      );
    }
    const skill = this.skillRepo.create(payload);
    return this.skillRepo.save(skill);
  }

  async updateSkill(id: number, data: Partial<SkillEntity>): Promise<SkillEntity> {
    const skill = await this.skillRepo.findOne({ where: { id } });
    if (!skill) throw new NotFoundException(`Skill #${id} not found`);

    const payload: Partial<SkillEntity> = { ...data };
    if (payload.img) {
      payload.img = await this.resolveImageUrl(
        payload.img,
        'skills',
        'skill-icon',
      );
    }

    Object.assign(skill, payload);
    return this.skillRepo.save(skill);
  }

  async deleteSkill(id: number): Promise<{ success: boolean }> {
    const res = await this.skillRepo.delete(id);
    return { success: (res.affected ?? 0) > 0 };
  }

  // ========================
  // PROJECTS
  // ========================
  async getProjects(): Promise<ProjectEntity[]> {
    return this.projectRepo.find({
      order: { displayOrder: 'ASC', id: 'ASC' },
    });
  }

  async getProjectById(id: number): Promise<ProjectEntity> {
    const project = await this.projectRepo.findOne({ where: { id } });
    if (!project) {
      throw new NotFoundException(`Project with ID ${id} not found`);
    }
    return project;
  }

  async createProject(data: Partial<ProjectEntity>): Promise<ProjectEntity> {
    const payload: Partial<ProjectEntity> = { ...data };
    if (payload.img) {
      payload.img = await this.resolveImageUrl(
        payload.img,
        'projects',
        'project-cover',
      );
    }
    const project = this.projectRepo.create(payload);
    return this.projectRepo.save(project);
  }

  async updateProject(id: number, data: Partial<ProjectEntity>): Promise<ProjectEntity> {
    const project = await this.getProjectById(id);
    const payload: Partial<ProjectEntity> = { ...data };
    if (payload.img) {
      payload.img = await this.resolveImageUrl(
        payload.img,
        'projects',
        'project-cover',
      );
    }
    Object.assign(project, payload);
    return this.projectRepo.save(project);
  }

  async deleteProject(id: number): Promise<{ success: boolean }> {
    const res = await this.projectRepo.delete(id);
    return { success: (res.affected ?? 0) > 0 };
  }

  // ========================
  // SERVICES
  // ========================
  async getServices(): Promise<ServiceEntity[]> {
    return this.serviceRepo.find({
      order: { displayOrder: 'ASC', id: 'ASC' },
    });
  }

  async createService(data: Partial<ServiceEntity>): Promise<ServiceEntity> {
    const service = this.serviceRepo.create(data);
    return this.serviceRepo.save(service);
  }

  async updateService(id: number, data: Partial<ServiceEntity>): Promise<ServiceEntity> {
    const service = await this.serviceRepo.findOne({ where: { id } });
    if (!service) throw new NotFoundException(`Service #${id} not found`);
    Object.assign(service, data);
    return this.serviceRepo.save(service);
  }

  async deleteService(id: number): Promise<{ success: boolean }> {
    const res = await this.serviceRepo.delete(id);
    return { success: (res.affected ?? 0) > 0 };
  }

  // ========================
  // EXPERIENCES & EDUCATION
  // ========================
  async getWorkExperiences(): Promise<WorkExperienceEntity[]> {
    return this.workRepo.find({
      order: { displayOrder: 'ASC', id: 'ASC' },
    });
  }

  async createWorkExperience(data: Partial<WorkExperienceEntity>): Promise<WorkExperienceEntity> {
    const item = this.workRepo.create(data);
    return this.workRepo.save(item);
  }

  async updateWorkExperience(id: number, data: Partial<WorkExperienceEntity>): Promise<WorkExperienceEntity> {
    const item = await this.workRepo.findOne({ where: { id } });
    if (!item) throw new NotFoundException(`Work Experience #${id} not found`);
    Object.assign(item, data);
    return this.workRepo.save(item);
  }

  async deleteWorkExperience(id: number): Promise<{ success: boolean }> {
    const res = await this.workRepo.delete(id);
    return { success: (res.affected ?? 0) > 0 };
  }

  async getEducations(): Promise<EducationEntity[]> {
    return this.eduRepo.find({
      order: { displayOrder: 'ASC', id: 'ASC' },
    });
  }

  async createEducation(data: Partial<EducationEntity>): Promise<EducationEntity> {
    const item = this.eduRepo.create(data);
    return this.eduRepo.save(item);
  }

  async updateEducation(id: number, data: Partial<EducationEntity>): Promise<EducationEntity> {
    const item = await this.eduRepo.findOne({ where: { id } });
    if (!item) throw new NotFoundException(`Education #${id} not found`);
    Object.assign(item, data);
    return this.eduRepo.save(item);
  }

  async deleteEducation(id: number): Promise<{ success: boolean }> {
    const res = await this.eduRepo.delete(id);
    return { success: (res.affected ?? 0) > 0 };
  }

  // ========================
  // CONTACT INFO & MESSAGES
  // ========================
  async getContactInfo(): Promise<ContactInfoEntity | null> {
    return this.contactRepo.findOne({
      where: {},
      order: { id: 'ASC' },
    });
  }

  async updateContactInfo(data: Partial<ContactInfoEntity>): Promise<ContactInfoEntity> {
    let contact = await this.getContactInfo();
    if (!contact) {
      contact = this.contactRepo.create(data);
    } else {
      Object.assign(contact, data);
    }
    return this.contactRepo.save(contact);
  }

  async createContactMessage(
    dto: CreateContactMessageDto,
  ): Promise<ContactMessageEntity> {
    const message = this.messageRepo.create(dto);
    return this.messageRepo.save(message);
  }

  async getContactMessages(): Promise<ContactMessageEntity[]> {
    return this.messageRepo.find({
      order: { createdAt: 'DESC' },
    });
  }

  async markMessageAsRead(id: number, isRead = true): Promise<ContactMessageEntity> {
    const msg = await this.messageRepo.findOne({ where: { id } });
    if (!msg) throw new NotFoundException(`Message #${id} not found`);
    msg.isRead = isRead;
    return this.messageRepo.save(msg);
  }

  async deleteMessage(id: number): Promise<{ success: boolean }> {
    const res = await this.messageRepo.delete(id);
    return { success: (res.affected ?? 0) > 0 };
  }

  /**
   * Combined high-efficiency bundle returning all portfolio data for front-end SSR hydration.
   */
  async getAllPortfolioData() {
    const [
      profile,
      about,
      skills,
      projects,
      services,
      workExperiences,
      educations,
      contact,
    ] = await Promise.all([
      this.getHeroProfile(),
      this.getAboutMe(),
      this.getSkills(),
      this.getProjects(),
      this.getServices(),
      this.getWorkExperiences(),
      this.getEducations(),
      this.getContactInfo(),
    ]);

    return {
      profile,
      about,
      skills,
      projects,
      services,
      workExperiences,
      educations,
      contact,
    };
  }

  // ========================
  // BASE64 IMAGE UPLOAD & HELPERS
  // ========================

  /**
   * Accepts an image sent as base64 (either Data URI or raw base64 string),
   * validates its format & size, persists it to disk, and returns URL metadata.
   */
  async uploadBase64Image(
    dtoOrBase64: UploadImageDto | string,
    optionalFileName?: string,
    optionalFolder?: string,
  ): Promise<UploadImageResult> {
    const base64Input =
      typeof dtoOrBase64 === 'string' ? dtoOrBase64 : dtoOrBase64?.base64;
    const requestedFileName =
      typeof dtoOrBase64 === 'string'
        ? optionalFileName
        : (dtoOrBase64?.fileName ?? optionalFileName);
    const folder =
      typeof dtoOrBase64 === 'string'
        ? optionalFolder
        : (dtoOrBase64?.folder ?? optionalFolder);

    if (!base64Input || typeof base64Input !== 'string' || !base64Input.trim()) {
      throw new BadRequestException('Base64 image content is required');
    }

    let mimeType: string | null = null;
    let rawBase64 = base64Input.trim();

    const dataUriMatch = rawBase64.match(
      /^data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+);base64,(.+)$/s,
    );
    if (dataUriMatch) {
      mimeType = dataUriMatch[1].toLowerCase();
      rawBase64 = dataUriMatch[2].replace(/\s+/g, '');
    } else {
      rawBase64 = rawBase64.replace(/\s+/g, '');
      if (!/^[A-Za-z0-9+/=]+$/.test(rawBase64)) {
        throw new BadRequestException('Invalid base64 image string');
      }
    }

    const buffer = Buffer.from(rawBase64, 'base64');
    if (buffer.length === 0) {
      throw new BadRequestException('Decoded image buffer is empty');
    }

    const maxBytes = 15 * 1024 * 1024; // 15MB
    if (buffer.length > maxBytes) {
      throw new BadRequestException('Image file exceeds maximum 15MB limit');
    }

    const detectedMime = this.detectImageMimeFromBuffer(buffer);
    if (!mimeType) {
      mimeType = detectedMime;
    }

    if (!mimeType || !this.isAllowedImageMime(mimeType)) {
      throw new BadRequestException(
        'Unsupported or invalid image format. Supported formats: PNG, JPEG, WEBP, SVG, GIF, ICO, AVIF',
      );
    }

    const extension = this.getExtensionForMime(mimeType);
    const timestamp = Date.now();
    const randomHash = crypto.randomBytes(4).toString('hex');

    let finalFileName: string;
    if (requestedFileName) {
      const baseSanitized = path
        .basename(requestedFileName)
        .replace(/[^a-zA-Z0-9._-]/g, '_');
      const parsedExt = path.extname(baseSanitized);
      const nameWithoutExt = parsedExt
        ? baseSanitized.slice(0, -parsedExt.length)
        : baseSanitized;
      finalFileName = `${nameWithoutExt || 'image'}-${timestamp}-${randomHash}.${extension}`;
    } else {
      finalFileName = `upload-${timestamp}-${randomHash}.${extension}`;
    }

    const safeFolder = folder
      ? folder.replace(/[^a-zA-Z0-9_-]/g, '').trim()
      : '';
    const uploadRoot =
      process.env.UPLOAD_DIR || path.resolve(process.cwd(), 'uploads');
    const targetDir = safeFolder
      ? path.join(uploadRoot, safeFolder)
      : uploadRoot;

    try {
      await fs.promises.mkdir(targetDir, { recursive: true });
      await fs.promises.writeFile(path.join(targetDir, finalFileName), buffer);
    } catch (error) {
      throw new InternalServerErrorException(
        `Failed to save uploaded image: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }

    // Best-effort sync to frontend static directory (ws/public/images/uploads) when present
    const wsPublicDir = path.resolve(process.cwd(), '../ws/public/images/uploads');
    if (fs.existsSync(path.resolve(process.cwd(), '../ws/public/images'))) {
      try {
        const wsTargetDir = safeFolder
          ? path.join(wsPublicDir, safeFolder)
          : wsPublicDir;
        await fs.promises.mkdir(wsTargetDir, { recursive: true });
        await fs.promises.writeFile(
          path.join(wsTargetDir, finalFileName),
          buffer,
        );
      } catch {
        // Non-fatal if ws directory is read-only or unavailable
      }
    }

    const relativeSubPath = safeFolder
      ? `${safeFolder}/${finalFileName}`
      : finalFileName;

    return {
      success: true,
      fileName: finalFileName,
      originalName: requestedFileName,
      mimeType,
      extension,
      size: buffer.length,
      url: `/images/uploads/${relativeSubPath}`,
      backendUrl: `/uploads/${relativeSubPath}`,
    };
  }

  /**
   * Resolves an image field value: if it contains a base64 image string,
   * persists it via uploadBase64Image and returns the saved public URL;
   * otherwise returns the existing URL/path untouched.
   */
  async resolveImageUrl(
    imageValue: string,
    folder?: string,
    fileNamePrefix?: string,
  ): Promise<string> {
    if (!imageValue || !this.isBase64Image(imageValue)) {
      return imageValue;
    }
    const uploaded = await this.uploadBase64Image({
      base64: imageValue,
      folder,
      fileName: fileNamePrefix,
    });
    return uploaded.url;
  }

  /**
   * Checks whether a string represents a base64-encoded image (Data URI or raw base64 image bytes).
   */
  isBase64Image(value?: string): boolean {
    if (!value || typeof value !== 'string') return false;
    const trimmed = value.trim();
    if (!trimmed) return false;

    if (
      trimmed.startsWith('/') ||
      trimmed.startsWith('./') ||
      trimmed.startsWith('../') ||
      trimmed.startsWith('http://') ||
      trimmed.startsWith('https://')
    ) {
      return false;
    }

    if (/^data:image\/[a-zA-Z0-9.+-]+;base64,/i.test(trimmed)) {
      return true;
    }

    // Raw base64 fallback check via magic bytes
    const compact = trimmed.replace(/\s+/g, '');
    if (compact.length >= 16 && /^[A-Za-z0-9+/=]+$/.test(compact)) {
      const sample = Buffer.from(compact.slice(0, 128), 'base64');
      return this.detectImageMimeFromBuffer(sample) !== null;
    }

    return false;
  }

  /**
   * Resolves the filesystem path for a previously uploaded file.
   */
  getUploadedFilePath(fileName: string, folder?: string): string {
    const safeFileName = path.basename(fileName);
    const safeFolder = folder
      ? folder.replace(/[^a-zA-Z0-9_-]/g, '').trim()
      : '';
    const uploadRoot =
      process.env.UPLOAD_DIR || path.resolve(process.cwd(), 'uploads');
    const filePath = safeFolder
      ? path.join(uploadRoot, safeFolder, safeFileName)
      : path.join(uploadRoot, safeFileName);

    if (!fs.existsSync(filePath)) {
      throw new NotFoundException(`Uploaded file "${safeFileName}" not found`);
    }
    return filePath;
  }

  private detectImageMimeFromBuffer(buffer: Buffer): string | null {
    if (
      buffer.length >= 8 &&
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    ) {
      return 'image/png';
    }
    if (
      buffer.length >= 3 &&
      buffer[0] === 0xff &&
      buffer[1] === 0xd8 &&
      buffer[2] === 0xff
    ) {
      return 'image/jpeg';
    }
    if (
      buffer.length >= 6 &&
      buffer[0] === 0x47 &&
      buffer[1] === 0x49 &&
      buffer[2] === 0x46
    ) {
      return 'image/gif';
    }
    if (
      buffer.length >= 12 &&
      buffer.toString('ascii', 0, 4) === 'RIFF' &&
      buffer.toString('ascii', 8, 12) === 'WEBP'
    ) {
      return 'image/webp';
    }
    if (
      buffer.length >= 4 &&
      buffer[0] === 0x00 &&
      buffer[1] === 0x00 &&
      buffer[2] === 0x01 &&
      buffer[3] === 0x00
    ) {
      return 'image/x-icon';
    }
    if (
      buffer.length >= 12 &&
      buffer.toString('ascii', 4, 8) === 'ftyp' &&
      (buffer.toString('ascii', 8, 12) === 'avif' ||
        buffer.toString('ascii', 8, 12) === 'avis')
    ) {
      return 'image/avif';
    }

    const preview = buffer
      .subarray(0, 512)
      .toString('utf8')
      .trim()
      .toLowerCase();
    if (
      preview.includes('<svg') &&
      (preview.startsWith('<svg') ||
        preview.startsWith('<?xml') ||
        preview.startsWith('<!doctype svg'))
    ) {
      return 'image/svg+xml';
    }

    return null;
  }

  private isAllowedImageMime(mime: string): boolean {
    const allowed = [
      'image/png',
      'image/jpeg',
      'image/jpg',
      'image/webp',
      'image/svg+xml',
      'image/gif',
      'image/x-icon',
      'image/vnd.microsoft.icon',
      'image/avif',
    ];
    return allowed.includes(mime.toLowerCase());
  }

  private getExtensionForMime(mime: string): string {
    switch (mime.toLowerCase()) {
      case 'image/png':
        return 'png';
      case 'image/jpeg':
      case 'image/jpg':
        return 'jpg';
      case 'image/webp':
        return 'webp';
      case 'image/svg+xml':
        return 'svg';
      case 'image/gif':
        return 'gif';
      case 'image/x-icon':
      case 'image/vnd.microsoft.icon':
        return 'ico';
      case 'image/avif':
        return 'avif';
      default:
        return 'png';
    }
  }
}
