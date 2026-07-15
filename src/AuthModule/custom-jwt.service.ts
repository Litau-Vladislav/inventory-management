import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createHmac, timingSafeEqual } from 'crypto';
import { UserRoleEnum } from '.././database/database.types';

export interface JwtPayload {
  sub: string;
  email: string;
  role: UserRoleEnum;
  iat: number;
  exp: number;
}

@Injectable()
export class CustomJwtService {
  constructor(private readonly configService: ConfigService) {}

  verify(token: string): JwtPayload {
  const [headerPart, payloadPart, signature] = this.splitToken(token);

  const header = this.decode<{ alg: string; typ?: string }>(headerPart);

  if (header.alg !== 'HS256') {
    throw new UnauthorizedException('Unsupported JWT algorithm');
  }

  const payload = this.decode<JwtPayload>(payloadPart);

  this.verifySignature(headerPart, payloadPart, signature);

  this.checkExpiration(payload);

  return payload;
}

  private splitToken(token: string): [string, string, string] {
  if (!token) {
    throw new UnauthorizedException('Token not found');
  }

  const parts = token.split('.');

  if (parts.length !== 3) {
    throw new UnauthorizedException('Invalid JWT format');
  }

  const [header, payload, signature] = parts;

  return [header, payload, signature];
}

  private decode<T>(value: string): T {
  try {
    const json = this.decodeBase64Url(value);
    return JSON.parse(json) as T;
  } catch {
    throw new UnauthorizedException('Invalid JWT payload');
  }
}

  private decodeBase64Url(value: string): string {
  // Base64URL -> Base64
  let base64 = value
    .replace(/-/g, '+')
    .replace(/_/g, '/');

  while (base64.length % 4 !== 0) {
    base64 += '=';
  }

  return Buffer.from(base64, 'base64').toString('utf-8');
}

  private verifySignature(
  header: string,
  payload: string,
  signature: string,
): void {
  const secret = this.configService.get<string>('JWT_SECRET');

  if (!secret) {
    throw new Error('JWT_SECRET is not configured');
  }

  const data = `${header}.${payload}`;

  const expectedSignature = createHmac('sha256', secret)
    .update(data)
    .digest('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

  const expectedBuffer = Buffer.from(expectedSignature);
  const actualBuffer = Buffer.from(signature);

  if (
    expectedBuffer.length !== actualBuffer.length ||
    !timingSafeEqual(expectedBuffer, actualBuffer)
  ) {
    throw new UnauthorizedException('Invalid JWT signature');
  }
}

  private checkExpiration(payload: JwtPayload): void {
  const now = Math.floor(Date.now() / 1000);

  if (payload.exp <= now) {
    throw new UnauthorizedException('JWT has expired');
  }
}
}