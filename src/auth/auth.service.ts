import { Injectable, UnauthorizedException } from '@nestjs/common';
import { User } from '../users/user.entity';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { LoginRequestDto } from './dto/login-request.dto';
import { TokenResponseDto } from './dto/token-response.dto';
import { TokensService } from './tokens.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly tokensService: TokensService,
  ) {}

  async getAuthenticatedUser(
    username: string,
    password: string,
  ): Promise<User> {
    const user: User = await this.usersService.getConfirmedByEmail(username);
    const isPasswordCorrect: boolean = await bcrypt.compare(
      password,
      user.password,
    );

    if (!isPasswordCorrect) {
      throw new UnauthorizedException();
    }

    return user;
  }

  async login(loginDto: LoginRequestDto): Promise<TokenResponseDto> {
    const user = await this.getAuthenticatedUser(
      loginDto.email,
      loginDto.password,
    );

    const accessToken = this.tokensService.generateAccessToken(user.role);

    const tokenDto = new TokenResponseDto();
    tokenDto.accessToken = accessToken;

    return tokenDto;
  }
}
