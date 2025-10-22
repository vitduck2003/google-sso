import { Controller, Get, Req, Res, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import type { Request, Response } from 'express';

interface GoogleUser {
  googleId: string;
  email: string;
  name: string;
  avatar: string;
}

interface RequestWithUser extends Request {
  user: GoogleUser;
}

@Controller()
export class AuthGoogleController {
  @Get()
  home(@Res() res: Response) {
    res.sendFile('index.html', { root: './public' });
  }

  @Get('auth/google')
  @UseGuards(AuthGuard('google'))
  async googleLogin() {
    // Tự động redirect sang Google Login
  }

  @Get('auth/google/callback')
  @UseGuards(AuthGuard('google'))
  googleCallback(@Req() req: RequestWithUser, @Res() res: Response) {
    console.log('Authenticated user:', req);
    const user = req.user;
    res.send(`
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 50px auto; padding: 20px; text-align: center; background: #f0f9ff; border-radius: 10px;">
          <h2 style="color: #16a34a;">✅ Google Login Successful!</h2>
          <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <img src="${user?.avatar}" width="80" style="border-radius: 50%; margin-bottom: 10px;" />
            <h3 style="color: #1f2937; margin: 10px 0;">👋 Hello, ${user?.name}!</h3>
            <p style="color: #6b7280;"><strong>📧 Email:</strong> ${user?.email}</p>
            <p style="color: #6b7280;"><strong>🆔 Google ID:</strong> ${user?.googleId}</p>
          </div>
          <a href="/auth/logout" style="background: #ef4444; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; margin: 10px;">
            🚪 Logout
          </a>
          <a href="/" style="background: #3b82f6; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; margin: 10px;">
            🏠 Home
          </a>
        </div>
        `);
  }

  @Get('auth/logout')
  logout(@Req() req: Request, @Res() res: Response) {
    req.logout((err: unknown) => {
      if (err) {
        console.error('Logout error:', err);
      }
      res.redirect('/');
    });
  }
}
