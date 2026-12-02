import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  Res,
} from '@nestjs/common';
import { LoginRequestDto } from './dto/login-request.dto';
import express from 'express';
import { AuthService } from './auth.service';
import { Public } from './types/auth.decorators';

@Controller('auth')
export class AuthController {
  constructor(private readonly service: AuthService) {}

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(
    @Body() loginDto: LoginRequestDto,
    @Res({ passthrough: true }) response: express.Response,
  ): Promise<void> {
    const tokenDto =  await this.service.login(loginDto);
    this.setTokenCookiesToResponse(response, tokenDto.accessToken);
  }

  private setTokenCookiesToResponse(
    response: express.Response,
    accessToken: string,
  ): void {
    response.cookie('access-token', accessToken, {
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 15 * 60 * 1000,
    });
  }
}
