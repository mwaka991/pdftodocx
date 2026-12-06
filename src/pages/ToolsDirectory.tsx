import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { 
  Sparkles, 
  FileText, 
  Minimize2, 
  Maximize, 
  Files, 
  RefreshCw, 
  Search, 
  ArrowRight 
} from 'lucide-react';
import { TOOLS } from '../data/tools';
import { ToolCategory } from '../types';

export const ToolsDirectory: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = (searchParams.get('category') as ToolCategory) || 'all';
  const initialQuery = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState<ToolCategory | 'all'>(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);

  const filteredTools = TOOLS.filter(tool => {
    const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
    const matchesSearch = !searchQuery || tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
    <div className="min-h-screen bg-zinc-50/50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-2 block">
            Complete Toolkit
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 mb-4">
            All Online Utilities
          </h1>
          <p className="text-base text-zinc-600">
            Choose from our professional suite of image editors, PDF converters, and document utilities.
          </p>

          {/* Search bar */}
          <div className="mt-8 max-w-lg mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tools by name or description..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white border border-zinc-300 shadow-sm text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20"
            />
          </div>

          {/* Filter tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {[
              { id: 'all', label: 'All Tools' },
              { id: 'image', label: 'Image Tools' },
              { id: 'pdf', label: 'PDF Tools' },
              { id: 'document', label: 'Document Tools' }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
                    : 'bg-white text-zinc-600 border border-zinc-200 hover:bg-zinc-50 hover:text-zinc-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filteredTools.length === 0 ? (
          <div className="bg-white rounded-3xl border border-zinc-200 p-12 text-center max-w-lg mx-auto">
            <h3 className="text-lg font-bold text-zinc-900 mb-1">No tools found</h3>
            <p className="text-sm text-zinc-500 mb-6">Try adjusting your search query or category filter.</p>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-medium"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools.map((tool) => (
              <Link
                key={tool.id}
                to={tool.route}
                className="bg-white rounded-3xl p-8 border border-zinc-200/80 hover:border-indigo-300 hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                      {getToolIcon(tool.iconName)}
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-zinc-100 text-zinc-700 group-hover:bg-indigo-50 group-hover:text-indigo-700 transition-colors">
                      {tool.categoryLabel}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-zinc-900 group-hover:text-indigo-600 transition-colors mb-2">
                    {tool.name}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed mb-6">
                    {tool.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-100 flex items-center justify-between text-xs font-semibold text-indigo-600">
                  <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Launch tool <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-zinc-400 font-mono">Max {tool.maxFileSize}</span>
                </div>
              </Link>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
