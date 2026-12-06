import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, HelpCircle, ArrowRight, ShieldCheck, Zap, Sparkles, FileText, Minimize2, Maximize, Files, RefreshCw } from 'lucide-react';
import { ToolItem } from '../types';
import { TOOLS } from '../data/tools';

interface ToolLayoutProps {
  tool: ToolItem;
  children: React.ReactNode;
}

export const ToolLayout: React.FC<ToolLayoutProps> = ({ tool, children }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const relatedTools = TOOLS.filter(t => t.id !== tool.id && t.category === tool.category).slice(0, 3);
  const fallbackRelated = relatedTools.length > 0 ? relatedTools : TOOLS.filter(t => t.id !== tool.id).slice(0, 3);

  const getToolIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-indigo-600" />;
      case 'FileText': return <FileText className="w-5 h-5 text-indigo-600" />;
      case 'Minimize2': return <Minimize2 className="w-5 h-5 text-indigo-600" />;
      case 'Maximize': return <Maximize className="w-5 h-5 text-indigo-600" />;
      case 'Files': return <Files className="w-5 h-5 text-indigo-600" />;
      default: return <RefreshCw className="w-5 h-5 text-indigo-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50/50 pb-20">
      {/* Breadcrumb Header */}
      <div className="bg-white border-b border-zinc-200/80 py-6">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center text-sm text-zinc-500 mb-3 gap-2">
            <Link to="/" className="hover:text-zinc-900 transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4 text-zinc-400" />
            <Link to="/tools" className="hover:text-zinc-900 transition-colors">Tools</Link>
            <ChevronRight className="w-4 h-4 text-zinc-400" />
            <span className="text-zinc-900 font-medium">{tool.name}</span>
          </nav>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-600 border border-indigo-100">
                  {tool.categoryLabel}
                </span>
                {tool.badge && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100">
                    {tool.badge}
                  </span>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900">
                {tool.name}
              </h1>
              <p className="text-sm sm:text-base text-zinc-600 mt-1 max-w-2xl">
                {tool.description}
              </p>
            </div>
            
            <div className="flex items-center gap-4 text-xs text-zinc-500 bg-zinc-100/80 p-3 rounded-xl border border-zinc-200/60">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Secure & Private</span>
              </div>
              <div className="w-px h-4 bg-zinc-200" />
              <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-500" />
                <span>Instant Processing</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Tool Interface */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="bg-white rounded-3xl shadow-xl shadow-zinc-200/50 border border-zinc-200/80 overflow-hidden p-6 sm:p-10">
          {children}
        </div>

        {/* FAQs Section */}
        {tool.faqs && tool.faqs.length > 0 && (
          <div className="mt-16">
            <h2 className="text-xl font-bold text-zinc-900 mb-6 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-indigo-600" />
              Frequently Asked Questions
            </h2>
            <div className="grid gap-3">
              {tool.faqs.map((faq, idx) => (
                <div 
                  key={idx}
                  className="bg-white rounded-2xl border border-zinc-200 overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left font-medium text-zinc-900 hover:bg-zinc-50 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <span className={`text-zinc-400 transition-transform duration-200 ${openFaq === idx ? 'rotate-180 text-indigo-600' : ''}`}>
                      ↓
                    </span>
                  </button>
                  {openFaq === idx && (
                    <div className="px-5 pb-5 text-sm text-zinc-600 leading-relaxed border-t border-zinc-100 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related Tools */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-zinc-900">Related Tools</h2>
            <Link to="/tools" className="text-sm font-semibold text-indigo-600 hover:text-indigo-500 flex items-center gap-1">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {fallbackRelated.map(related => (
              <Link
                key={related.id}
                to={related.route}
                className="bg-white rounded-2xl p-6 border border-zinc-200/80 hover:border-indigo-300 hover:shadow-lg transition-all duration-200 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-4 group-hover:scale-110 transition-transform">
                    {getToolIcon(related.iconName)}
                  </div>
                  <h3 className="font-semibold text-zinc-900 group-hover:text-indigo-600 transition-colors">
                    {related.name}
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1 line-clamp-2">
                    {related.description}
                  </p>
                </div>
                <div className="mt-6 flex items-center text-xs font-semibold text-indigo-600 gap-1 group-hover:translate-x-1 transition-transform">
                  Use tool <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
