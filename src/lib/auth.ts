import crypto from 'crypto';
import { cookies } from 'next/headers';

export const SESSION_COOKIE_NAME = 'vt_geoint_session';
export const DEMO_EMAIL = 'demo@visiontact.com';
const DEMO_PASSWORDS = new Set(['test@123456']);

function getSigningSecret(): string {
  return process.env.SESSION_SECRET || 'visiontact-geoint-demo-signing-secret-2026';
}

export interface SessionUser {
  email: string;
  name: string;
  role: string;
  organization: string;
  clearanceTier: string;
  issuedAt: number;
}

export function validateDemoCredentials(email: string, password: string): boolean {
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedPassword = password.trim();
  return normalizedEmail === DEMO_EMAIL && DEMO_PASSWORDS.has(normalizedPassword);
}

export function createSessionToken(user: SessionUser): string {
  const payload = Buffer.from(JSON.stringify(user)).toString('base64url');
  const signature = crypto
    .createHmac('sha256', getSigningSecret())
    .update(payload)
    .digest('base64url');
  return `${payload}.${signature}`;
}

export function verifySessionToken(token: string | undefined): SessionUser | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, providedSig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(payload)
    .digest('base64url');

  const a = Buffer.from(providedSig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8')) as SessionUser;
    if (!parsed.email) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function getServerSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
