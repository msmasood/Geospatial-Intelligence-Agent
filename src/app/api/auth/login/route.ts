import { NextRequest, NextResponse } from 'next/server';
import {
  createSessionToken,
  SESSION_COOKIE_NAME,
  validateDemoCredentials,
} from '@/lib/auth';

function isHttpsRequest(req: NextRequest): boolean {
  const forwardedProto = req.headers.get('x-forwarded-proto');
  if (forwardedProto) {
    return forwardedProto.split(',')[0].trim() === 'https';
  }
  return req.nextUrl.protocol === 'https:';
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { email?: string; password?: string };
    const email = typeof body.email === 'string' ? body.email : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (!validateDemoCredentials(email, password)) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Invalid credentials. Use demo@visiontact.com and password test@123456.',
        },
        { status: 401 }
      );
    }

    const user = {
      email: 'demo@visiontact.com',
      name: 'VisionTact Analyst',
      role: 'Principal GEOINT Analyst',
      organization: 'VisionTact Orbital Intelligence',
      clearanceTier: 'Commercial Multi-Sensor Demo',
      issuedAt: Date.now(),
    };

    const token = createSessionToken(user);
    const secure = isHttpsRequest(req);
    const response = NextResponse.json({ ok: true, user, token });

    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: secure ? 'none' : 'lax',
      secure,
      partitioned: secure,
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Malformed login request payload.' },
      { status: 400 }
    );
  }
}
