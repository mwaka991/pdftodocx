import React from 'react';
import { Wrench, ShieldCheck, Zap, HeartHandshake } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-zinc-900 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-indigo-600/30">
            <Wrench className="w-6 h-6" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">About ToolBox</h1>
          <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
            Our mission is to empower professionals, creators, and students with lightning-fast, secure, and intuitive web utilities without bloated software or paywalls.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          <div className="p-6 rounded-3xl bg-zinc-50 border border-zinc-200">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-zinc-900 mb-2">Lightning Fast</h3>
            <p className="text-sm text-zinc-600">Optimized algorithms process your files in seconds right in your browser or secure cloud containers.</p>
          </div>
          <div className="p-6 rounded-3xl bg-zinc-50 border border-zinc-200">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-zinc-900 mb-2">Absolute Privacy</h3>
            <p className="text-sm text-zinc-600">Files are encrypted during transit and automatically purged from temporary storage after 1 hour.</p>
          </div>
          <div className="p-6 rounded-3xl bg-zinc-50 border border-zinc-200">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-zinc-900 mb-2">100% Free</h3>
            <p className="text-sm text-zinc-600">No forced registrations, subscriptions, or hidden paywalls for essential utilities.</p>
          </div>
        </div>

        <div className="space-y-4 pt-6 border-t border-zinc-100">
          <h2 className="text-2xl font-bold">Built for Modern Workflows</h2>
          <p className="text-zinc-600 leading-relaxed">
            Whether you are removing backgrounds for e-commerce product shots, converting complex financial PDFs into editable Word documents, or compressing high-resolution photos for faster website loading, ToolBox delivers professional-grade results every time.
          </p>
        </div>
      </div>
    </div>
  );
};
