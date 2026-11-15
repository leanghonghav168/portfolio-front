import { describe, it, expect, beforeEach, vi } from 'vitest';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';

describe('AuthController', () => {
  let controller: AuthController;
  let service: Partial<Record<keyof AuthService, any>>;

  const mockResponse = {
    accessToken: 'mock-jwt-token',
    user: {
      id: 1,
      email: 'admin@portfolio.com',
      name: 'Admin',
      role: 'admin',
    },
  };

  beforeEach(() => {
    service = {
      login: vi.fn().mockResolvedValue(mockResponse),
      getProfile: vi.fn().mockResolvedValue(mockResponse.user),
      verifyToken: vi.fn().mockReturnValue(mockResponse.user),
    };

    controller = new AuthController(service as AuthService);
  });

  it('login should authenticate and return tokens', async () => {
    const dto = { email: 'admin@portfolio.com', password: 'admin123' };
    const res = await controller.login(dto);
    expect(res).toEqual(mockResponse);
    expect(service.login).toHaveBeenCalledWith(dto);
  });

  it('getProfile should return authenticated user profile', async () => {
    const req = { user: { sub: 1, email: 'admin@portfolio.com' } };
    const res = await controller.getProfile(req);
    expect(res).toEqual(mockResponse.user);
    expect(service.getProfile).toHaveBeenCalledWith(1);
  });

  it('verifyToken should return valid status', () => {
    const req = { user: mockResponse.user };
    const res = controller.verifyToken(req);
    expect(res).toEqual({ valid: true, user: mockResponse.user });
  });

  it('logout should return success message', () => {
    const res = controller.logout();
    expect(res.success).toBe(true);
  });
});
