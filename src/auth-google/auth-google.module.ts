import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { AuthGoogleController } from './auth-google.controller';
import { GoogleStrategy } from './google.strategy';
import { SessionSerializer } from './session.serializer';

@Module({
  imports: [PassportModule.register({ session: true })],
  controllers: [AuthGoogleController],
  providers: [GoogleStrategy, SessionSerializer],
})
export class AuthGoogleModule {}
