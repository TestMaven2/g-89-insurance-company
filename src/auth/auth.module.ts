import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersModule } from '../users/users.module';
import { AuthController } from './auth.controller';
import { TokensService } from './tokens.service';

@Module({
  providers: [AuthService, TokensService],
  exports: [AuthService, TokensService],
  imports: [UsersModule],
  controllers: [AuthController],
})
export class AuthModule {}
