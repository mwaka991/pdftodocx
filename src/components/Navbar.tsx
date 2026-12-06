import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2">
              <span className="font-bold text-xl tracking-tight text-zinc-900">
                remove<span className="text-indigo-600">bg</span>
              </span>
            </Link>

            {/* Nav Links */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600">
              <Link to="/tools/background-remover" className="hover:text-zinc-900 transition-colors">Upload</Link>
              <Link to="/tools" className="hover:text-zinc-900 transition-colors">Sub-editing</Link>
              <Link to="/tools" className="hover:text-zinc-900 transition-colors">API</Link>
              <Link to="/tools" className="hover:text-zinc-900 transition-colors">Pricing</Link>
            </nav>
          </div>

          {/* Right Action */}
          <div className="flex items-center gap-4">
            <Link
              to="/tools"
              className="text-sm font-medium text-zinc-700 hover:text-zinc-900 transition-colors"
            >
              Log in
            </Link>
            <Link
              to="/tools/background-remover"
              className="px-4 py-2 rounded-full text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 shadow-sm transition-all"
            >
              Sign up
            </Link>
          </div>

        </div>
      </div>
    </header>
  );
};
