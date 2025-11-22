import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(username: string, password: string): Promise<any> {
    const user = await this.usersService.findByUsername(username);
    if (user && user.passwordHash) {
      const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
      if (isPasswordValid) {
        const { passwordHash, ...result } = user;
        return result;
      }
    }
    return null;
  }

  async login(user: any) {
    const payload = { username: user.username, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        department: user.department,
      },
    };
  }

  async loginAd(username: string, password: string): Promise<any> {
    // TODO: Implement AD authentication
    // For now, return mock
    throw new UnauthorizedException('AD authentication not implemented yet');
  }

  async loginIam(iamToken: string): Promise<any> {
    // TODO: Implement IAM SailPoint authentication
    // For now, return mock
    throw new UnauthorizedException('IAM authentication not implemented yet');
  }
}

