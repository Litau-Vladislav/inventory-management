import type { JwtPayload } from '../auth/custom-jwt.service';

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

export {};