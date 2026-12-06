import React from 'react';

export const Terms: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-zinc-900 py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Terms of Service</h1>
        <p className="text-sm text-zinc-500">Last updated: December 2026</p>
        <div className="space-y-6 text-zinc-600 leading-relaxed text-sm">
          <p>
            Welcome to ToolBox. By accessing or using our website and tools, you agree to comply with and be bound by the following terms and conditions.
          </p>
          <h2 className="text-lg font-bold text-zinc-900 pt-4">Use License</h2>
          <p>
            Permission is granted to temporarily use ToolBox utilities for personal, non-commercial transitory viewing and file processing only.
          </p>
          <h2 className="text-lg font-bold text-zinc-900 pt-4">Disclaimer</h2>
          <p>
            The materials and tools on ToolBox are provided on an 'as is' basis. ToolBox makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability or fitness for a particular purpose.
          </p>
        </div>
      </div>
    </div>
  );
};
