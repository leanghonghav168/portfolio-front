import { Test, TestingModule } from '@nestjs/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { PortfolioController } from './portfolio.controller.js';
import { PortfolioService } from './portfolio.service.js';

describe('PortfolioController - Upload Endpoints', () => {
  let controller: PortfolioController;

  const mockPortfolioService = {
    uploadBase64Image: vi.fn(),
    getUploadedFilePath: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PortfolioController],
      providers: [
        {
          provide: PortfolioService,
          useValue: mockPortfolioService,
        },
      ],
    }).compile();

    controller = module.get<PortfolioController>(PortfolioController);
  });

  it('POST /portfolio/upload delegates to portfolioService.uploadBase64Image', async () => {
    const mockResult = {
      success: true,
      fileName: 'avatar-123.png',
      mimeType: 'image/png',
      extension: 'png',
      size: 68,
      url: '/images/uploads/about/avatar-123.png',
      backendUrl: '/uploads/about/avatar-123.png',
    };
    mockPortfolioService.uploadBase64Image.mockResolvedValue(mockResult);

    const dto = {
      base64: 'data:image/png;base64,iVBORw0KGgo=',
      fileName: 'avatar.png',
      folder: 'about',
    };
    const result = await controller.uploadImage(dto);

    expect(mockPortfolioService.uploadBase64Image).toHaveBeenCalledWith(dto);
    expect(result).toEqual(mockResult);
  });

  it('GET /portfolio/uploads/:fileName resolves and sends file', () => {
    mockPortfolioService.getUploadedFilePath.mockReturnValue('/tmp/avatar.png');
    const sendFile = vi.fn();
    const mockRes = { sendFile } as unknown as import('express').Response;

    controller.serveUpload('avatar.png', mockRes);

    expect(mockPortfolioService.getUploadedFilePath).toHaveBeenCalledWith('avatar.png');
    expect(sendFile).toHaveBeenCalledWith('/tmp/avatar.png');
  });
});
