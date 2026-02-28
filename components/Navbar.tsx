'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRole } from './providers/RoleProvider';
import { getRoleLabel } from '@/lib/auth';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const { role, setRole } = useRole();
  const pathname = usePathname();

  if (!role) {
    return null;
  }

  const isDistrictView = pathname.startsWith('/district');
  const isBlockView = pathname.startsWith('/block');

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-pink-500 to-rose-400" />
          <h1 className="text-lg font-bold text-slate-900">Shiksha Shakti</h1>
        </div>

        <div className="flex items-center gap-4">
          {/* View Toggle */}
          {(isDistrictView || isBlockView) && (
            <div className="hidden sm:flex items-center gap-2 bg-slate-100 rounded-lg p-1">
              <Link href="/district">
                <Button
                  variant={isDistrictView ? "default" : "ghost"}
                  size="sm"
                  className={isDistrictView ? "bg-pink-600 text-white hover:bg-pink-700" : "text-slate-700 hover:bg-slate-200"}
                >
                  District View
                </Button>
              </Link>
              <Link href="/block">
                <Button
                  variant={isBlockView ? "default" : "ghost"}
                  size="sm"
                  className={isBlockView ? "bg-pink-600 text-white hover:bg-pink-700" : "text-slate-700 hover:bg-slate-200"}
                >
                  Block View
                </Button>
              </Link>
            </div>
          )}

          <div className="hidden sm:flex items-center gap-2">
            <span className="text-sm text-slate-600">Role:</span>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-pink-100 text-pink-700 text-sm font-medium">
              {getRoleLabel(role)}
            </span>
          </div>

          <Button
            onClick={() => setRole(null)}
            variant="outline"
            size="sm"
            className="text-slate-700 hover:bg-slate-100"
          >
            Logout
          </Button>
        </div>
      </div>
    </nav>
  );
}
