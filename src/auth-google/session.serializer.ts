import { PassportSerializer } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';

interface GoogleUser {
  googleId: string;
  email: string;
  name: string;
  avatar: string;
}

type DoneCallback = (err: Error | null, user?: GoogleUser | null) => void;

@Injectable()
export class SessionSerializer extends PassportSerializer {
  serializeUser(user: GoogleUser, done: DoneCallback): void {
    done(null, user);
  }

  deserializeUser(payload: GoogleUser, done: DoneCallback): void {
    done(null, payload);
  }
}
