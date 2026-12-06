import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Upload, Sparkles, ArrowRight, Check } from 'lucide-react';
import { TOOLS } from '../data/tools';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      navigate('/tools/background-remover');
    }
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      
      {/* Hero Section matching reference style */}
      <section className="pt-16 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left: Illustration & Headline */}
          <div className="space-y-6 text-center lg:text-left">
            <div className="relative mx-auto lg:mx-0 w-64 h-64 sm:w-80 sm:h-80 rounded-3xl bg-zinc-100 overflow-hidden flex items-center justify-center border border-zinc-200">
              {/* Sample person illustration preview */}
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-100/50 to-pink-100/30 flex items-center justify-center">
                <div className="text-center space-y-2 p-6">
                  <div className="w-20 h-20 rounded-full bg-indigo-600/10 mx-auto flex items-center justify-center text-indigo-600">
                    <Sparkles className="w-10 h-10 animate-pulse" />
                  </div>
                  <div className="text-xs font-semibold text-zinc-600">Original Subject Preview</div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-zinc-900">
                Remove Image <br />
                <span className="text-zinc-900">Background</span>
              </h1>
              <div className="flex items-center justify-center lg:justify-start gap-2 text-sm font-medium text-zinc-600">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 text-emerald-700">
                  <Check className="w-3 h-3" />
                </span>
                <span>100% Automatically and <strong className="text-zinc-900">Free</strong></span>
              </div>
            </div>
          </div>

          {/* Right: Clean Upload Card */}
          <div className="flex justify-center">
            <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-zinc-200 text-center space-y-6 relative overflow-hidden">
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-zinc-900">Play with an image</h3>
                <p className="text-xs text-zinc-500">Upload any photo to instantly remove background</p>
              </div>

              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="absolute inset-0 opacity-0 cursor-pointer z-10"
                />
                <button
                  type="button"
                  className="w-full py-4 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-base shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
                >
                  <Upload className="w-5 h-5" />
                  Upload Image
                </button>
              </div>

              <p className="text-xs text-zinc-400">or drop a file</p>

              {/* Sample thumbnails */}
              <div className="pt-4 border-t border-zinc-100">
                <div className="text-xs text-zinc-400 mb-3">No image? Try one of these:</div>
                <div className="flex items-center justify-center gap-3">
                  {[1, 2, 3].map((i) => (
                    <button
                      key={i}
                      onClick={() => navigate('/tools/background-remover')}
                      className="w-14 h-14 rounded-xl bg-zinc-100 border border-zinc-200 hover:border-indigo-500 transition-all overflow-hidden flex items-center justify-center text-xs font-semibold text-zinc-600"
                    >
                      Photo {i}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Viral Caption Text from Reference Image */}
        <div className="mt-24 text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xl sm:text-2xl font-bold text-zinc-900">
            Remove background from any image, <span className="underline decoration-indigo-600 underline-offset-4">completely free</span>.
          </p>
          <p className="text-sm text-zinc-500 font-mono">
            (Save this to try it)
          </p>
        </div>
      </section>

      {/* All Tools Quick Section */}
      <section className="py-16 bg-zinc-50 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-zinc-900">More Professional Utilities</h2>
            <Link to="/tools" className="text-sm font-semibold text-indigo-600 hover:text-indigo-500 flex items-center gap-1">
              View all tools <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TOOLS.map((tool) => (
              <Link
                key={tool.id}
                to={tool.route}
                className="bg-white p-6 rounded-2xl border border-zinc-200 hover:border-indigo-300 hover:shadow-md transition-all group"
              >
                <div className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-1">
                  {tool.categoryLabel}
                </div>
                <h3 className="font-bold text-zinc-900 group-hover:text-indigo-600 transition-colors mb-2">
                  {tool.name}
                </h3>
                <p className="text-xs text-zinc-500 line-clamp-2">
                  {tool.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};
