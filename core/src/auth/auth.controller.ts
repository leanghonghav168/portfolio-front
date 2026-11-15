import {
  Controller,
  Post,
  Get,
  Body,
  Req,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LoginDto, AuthResponseDto } from './dto/login.dto.js';
import { JwtAuthGuard } from './jwt-auth.guard.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /**
   * POST /api/auth/login
   * Authenticate with email & password, returning JWT access token
   */
  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body() dto: LoginDto): Promise<AuthResponseDto> {
    return this.authService.login(dto);
  }

  /**
   * GET /api/auth/profile
   * Retrieve current authenticated user profile
   */
  @Get('profile')
  @UseGuards(JwtAuthGuard)
  getProfile(@Req() req: any) {
    return this.authService.getProfile(req.user.sub);
  }

  /**
   * GET /api/auth/verify
   * Verify token validity
   */
  @Get('verify')
  @UseGuards(JwtAuthGuard)
  verifyToken(@Req() req: any) {
    return {
      valid: true,
      user: req.user,
    };
  }

  /**
   * POST /api/auth/logout
   * Logout confirmation endpoint
   */
  @Post('logout')
  @HttpCode(HttpStatus.OK)
  logout() {
    return {
      success: true,
      message: 'Logged out successfully',
    };
  }
}
