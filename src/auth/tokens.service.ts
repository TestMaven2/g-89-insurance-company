import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { UserRole } from '../users/enums/user-role.enum';
import jwt from 'jsonwebtoken';

@Injectable()
export class TokensService {
  private readonly accessSecret: string;

  constructor(private readonly configService: ConfigService) {
    this.accessSecret = this.configService.getOrThrow('JWT_ACCESS_SECRET');
  }

  generateAccessToken(userRole: UserRole): string {
    return jwt.sign({ role: userRole }, this.accessSecret, {
      expiresIn: '15m',
    });
  }

  getTokenFromCookies(cookies: string | undefined): string | null {
    if (cookies === undefined) {
      return null;
    }

    const cookiesList = cookies.split('; ');
    for (const cookie of cookiesList) {
      // access-token=87f6s87tfsaf67gsaf766tdafdgsaf76dstfsd
      if (cookie.startsWith('access-token=')) {
        return cookie.split('=', 2)[1];
      }
    }
    return null;
  }

  isUserRole(value: unknown): value is UserRole {
    return Object.values(UserRole).includes(value as UserRole);
  }

  validateTokenAndGetRole(token: string): UserRole {
    const payload = jwt.verify(token, this.accessSecret);
    if (
      payload !== null &&
      typeof payload === 'object' &&
      'role' in payload &&
      this.isUserRole(payload.role)
    ) {
      return payload.role;
    }
    throw new UnauthorizedException();
  }
}
