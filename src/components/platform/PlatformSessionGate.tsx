'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { SessionUser } from '@/lib/auth';
import { GeointWorkspace } from './GeointWorkspace';

export const CLIENT_TOKEN_KEY = 'vt_geoint_token';

interface PlatformSessionGateProps {
  initialUser: SessionUser | null;
}

export function PlatformSessionGate({ initialUser }: PlatformSessionGateProps) {
  const router = useRouter();
  const [user, setUser] = useState<SessionUser | null>(initialUser);
  const [checking, setChecking] = useState<boolean>(!initialUser);

  useEffect(() => {
    if (initialUser) {
      setUser(initialUser);
      setChecking(false);
      return;
    }

    let cancelled = false;

    async function verifyClientSession() {
      let token: string | null = null;
      try {
        token =
          window.sessionStorage.getItem(CLIENT_TOKEN_KEY) ||
          window.localStorage.getItem(CLIENT_TOKEN_KEY);
      } catch {
        token = null;
      }

      if (!token) {
        if (!cancelled) {
          router.replace('/login');
        }
        return;
      }

      try {
        const res = await fetch('/api/auth/session', {
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store',
        });
        const data = (await res.json()) as {
          authenticated?: boolean;
          user?: SessionUser | null;
        };

        if (!cancelled && data.authenticated && data.user) {
          setUser(data.user);
          setChecking(false);
          return;
        }
      } catch {
        // Fall through to redirect
      }

      try {
        window.sessionStorage.removeItem(CLIENT_TOKEN_KEY);
        window.localStorage.removeItem(CLIENT_TOKEN_KEY);
      } catch {
        // Ignore storage errors
      }

      if (!cancelled) {
        router.replace('/login');
      }
    }

    verifyClientSession();
    return () => {
      cancelled = true;
    };
  }, [initialUser, router]);

  if (checking || !user) {
    return (
      <div className="min-h-screen bg-[#070B12] text-slate-200 flex items-center justify-center p-6">
        <div className="text-center space-y-2">
          <div className="font-display text-lg font-semibold text-white">
            VisionTact GeoInt
          </div>
          <p className="text-xs font-mono text-slate-400">
            Verifying analyst session...
          </p>
        </div>
      </div>
    );
  }

  return <GeointWorkspace user={user} />;
}
