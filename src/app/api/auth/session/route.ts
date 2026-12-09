import { NextRequest, NextResponse } from 'next/server';
import { getServerSession, verifySessionToken } from '@/lib/auth';

export async function GET(req: NextRequest) {
  let user = await getServerSession();

  if (!user) {
    const authHeader = req.headers.get('authorization') || '';
    if (authHeader.startsWith('Bearer ')) {
      const bearerToken = authHeader.slice('Bearer '.length).trim();
      user = verifySessionToken(bearerToken);
    }
  }

  if (!user) {
    return NextResponse.json({ authenticated: false, user: null }, { status: 200 });
  }
  return NextResponse.json({ authenticated: true, user }, { status: 200 });
}
