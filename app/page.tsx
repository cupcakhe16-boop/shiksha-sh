'use client';

import React from 'react';
import { useRole } from '@/components/providers/RoleProvider';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

export default function Home() {
  const { role, setRole, mounted } = useRole();
  const router = useRouter();
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  React.useEffect(() => {
    if (!mounted || !isClient) return;

    if (role === 'DISTRICT_OFFICER') {
      router.push('/district');
    } else if (role === 'BLOCK_OFFICER') {
      router.push('/block');
    }
  }, [role, router, mounted, isClient]);

  const handleSelectRole = (selectedRole: 'DISTRICT_OFFICER' | 'BLOCK_OFFICER') => {
    setRole(selectedRole);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4">
      {/* Hero Content */}
      <div className="max-w-2xl w-full text-center mb-12">
        <div className="mb-6 flex justify-center">
          <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-400 shadow-lg" />
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4 text-balance">
          Shiksha Shakti
        </h1>

        <p className="text-lg text-slate-600 mb-8 text-pretty">
          AI-powered district and block-level education equity platform that predicts dropout risk among adolescent girls and marginalized students, enabling proactive and targeted interventions in government schools.
        </p>
      </div>

      {/* Role Selection */}
      <div className="w-full max-w-md">
        <p className="text-center text-slate-700 font-semibold mb-6">Select Your Role to Continue</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* District Officer */}
          <button
            onClick={() => handleSelectRole('DISTRICT_OFFICER')}
            className="group relative overflow-hidden rounded-2xl border-2 border-pink-200 bg-white p-6 text-left transition-all hover:border-pink-500 hover:shadow-lg hover:shadow-pink-200"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-pink-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="relative z-10">
              <h3 className="text-lg font-bold text-slate-900 mb-1">District Officer</h3>
              <p className="text-sm text-slate-600">
                Strategic overview and resource allocation
              </p>
            </div>
          </button>

          {/* Block Officer */}
          <button
            onClick={() => handleSelectRole('BLOCK_OFFICER')}
            className="group relative overflow-hidden rounded-2xl border-2 border-pink-200 bg-white p-6 text-left transition-all hover:border-pink-500 hover:shadow-lg hover:shadow-pink-200"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-pink-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="relative z-10">
              <h3 className="text-lg font-bold text-slate-900 mb-1">Block Officer</h3>
              <p className="text-sm text-slate-600">
                Field operations and school monitoring
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-12 text-center text-sm text-slate-500 max-w-md">
        <p>
          This is a demonstration platform showing AI-powered insights for education equity monitoring across government schools.
        </p>
      </div>
    </div>
  );
}
