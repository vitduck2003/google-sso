import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { AuthGoogleModule } from './auth-google/auth-google.module';

@Module({
  imports: [PassportModule.register({ session: true }), AuthGoogleModule],
})
export class AppModule {}
