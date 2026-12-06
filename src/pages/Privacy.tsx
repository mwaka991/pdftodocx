import React from 'react';

export const Privacy: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-zinc-900 py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Privacy Policy</h1>
        <p className="text-sm text-zinc-500">Last updated: December 2026</p>
        <div className="space-y-6 text-zinc-600 leading-relaxed text-sm">
          <p>
            At ToolBox, accessible from toolbox.app, your privacy is one of our main priorities. This Privacy Policy document contains types of information that is collected and recorded by ToolBox and how we use it.
          </p>
          <h2 className="text-lg font-bold text-zinc-900 pt-4">File Security and Deletion</h2>
          <p>
            All files uploaded by users for background removal, compression, conversion, or PDF manipulation are processed securely. Files are stored in temporary isolated storage and are automatically and permanently deleted from our servers within 60 minutes of processing. We never inspect, share, or monetize your uploaded documents.
          </p>
          <h2 className="text-lg font-bold text-zinc-900 pt-4">Log Files</h2>
          <p>
            ToolBox follows a standard procedure of using log files. These files log visitors when they visit websites. The information collected includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks.
          </p>
        </div>
      </div>
    </div>
  );
};
