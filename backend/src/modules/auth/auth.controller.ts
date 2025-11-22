import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './guards/local-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @UseGuards(LocalAuthGuard)
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Request() req) {
    return this.authService.login(req.user);
  }

  @Post('login/ad')
  @HttpCode(HttpStatus.OK)
  async loginAd(@Body() body: { username: string; password: string }) {
    return this.authService.loginAd(body.username, body.password);
  }

  @Post('login/iam')
  @HttpCode(HttpStatus.OK)
  async loginIam(@Body() body: { iamToken: string }) {
    return this.authService.loginIam(body.iamToken);
  }
}

