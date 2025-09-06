'use client';
import { useState } from 'react';
import { Menu, X, ChevronDown, ArrowRight, User } from 'lucide-react';
import Link from 'next/link';
import ProfileDropdown from './ProfileDropdown';
import useAuthStore from '@/utility/justAuth';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [subjectsOpen, setSubjectsOpen] = useState(false);
  const [browseOpen, setBrowseOpen] = useState(false);

  const { isLoggedIn, logout } = useAuthStore();

  const handleLogout = async () => {
    logout();
    localStorage.clear();
    await fetch('/api/logout');
    window.location.href = '/auth';
  };

  const browseOptions = [
    'Book', 'Book Chapters', 'Conference Proceeding', 'Dissertation',
    'Question Papers', 'Research Papers', 'Thesis'
  ];

  return (
    <header className="bg-white text-gray-800 shadow-md border-b" style={{ backgroundColor: '#ffffff' }}>
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 lg:px-8 py-3">
        {/* Left Side - Logo only */}
        <div className="flex items-center">
          <Link href="/" className="flex items-center">
            <img src="/logo.png" alt="Logo" className="h-12" />
          </Link>
        </div>

        {/* Center Navigation */}
        <nav className="hidden md:flex items-center justify-center space-x-12 font-bold text-sm flex-1">
          <Link href="/" className="hover:text-blue-600 transition-colors">HOME</Link>

          {/* Browse Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setBrowseOpen(true)}
            onMouseLeave={() => setBrowseOpen(false)}
          >
            <button
              onClick={() => setBrowseOpen(!browseOpen)}
              className="hover:text-blue-600 transition-colors flex items-center gap-1"
            >
              BROWSE
              <ChevronDown size={16} className={`transition-transform ${browseOpen ? 'rotate-180' : ''}`} />
            </button>

            {browseOpen && (
              <div className="absolute top-full left-0 pt-2 w-56 z-50">
                <div className="bg-white border border-gray-200 rounded-lg shadow-lg">
                  <div className="py-2 max-h-96 overflow-y-auto">
                    {browseOptions.map((option) => (
                      <Link
                        key={option}
                        href={`/type/${encodeURIComponent(option.toLowerCase().replace(/\s+/g, '-'))}`}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                      >
                        {option}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link href="/subjects" className="hover:text-blue-600 transition-colors">SUBJECTS</Link>
        </nav>

        {/* Right Side - Simple Login Button matching Home style */}
        <div className="hidden md:block">
          {isLoggedIn ? (
            <ProfileDropdown onLogout={handleLogout} />
          ) : (
            <Link
              href="/auth"
              className="flex items-center gap-2 px-6 py-2 text-sm font-medium text-white rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
              style={{ backgroundColor: 'rgba(0, 188, 212, 0.9)' }}
            >
              <User size={16} className="text-white" />
              <span className="font-medium">Login</span>
            </Link>
          )}
        </div>

        {/* Mobile Hamburger Menu */}
        <button 
          className="md:hidden p-2 text-gray-800 hover:text-blue-600 transition-colors" 
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Simple Mobile Menu */}
      {open && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-4 space-y-2">
            <Link 
              href="/" 
              className="block py-2 text-sm text-gray-700 hover:text-blue-600 transition-colors"
              onClick={() => setOpen(false)}
            >
              HOME
            </Link>

            {/* Mobile Browse */}
            <div className="w-full">
              <button
                onClick={() => setBrowseOpen(!browseOpen)}
                className="w-full flex items-center justify-between py-2 text-sm text-gray-700 hover:text-blue-600 transition-colors"
              >
                <span>BROWSE</span>
                <ChevronDown size={16} className={`transition-transform ${browseOpen ? 'rotate-180' : ''}`} />
              </button>
              {browseOpen && (
                <div className="mt-2 ml-4 space-y-1 max-h-48 overflow-y-auto">
                  {browseOptions.map((option) => (
                    <Link
                      key={option}
                      href={`/type/${encodeURIComponent(option.toLowerCase().replace(/\s+/g, '-'))}`}
                      className="block py-1 text-xs text-gray-600 hover:text-blue-600 transition-colors"
                      onClick={() => setOpen(false)}
                    >
                      {option}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link 
              href="/subjects" 
              className="block py-2 text-sm text-gray-700 hover:text-blue-600 transition-colors"
              onClick={() => setOpen(false)}
            >
              SUBJECTS
            </Link>

            {/* Mobile Auth Section */}
            <div className="pt-2 border-t border-gray-200">
              {isLoggedIn ? (
                <>
                  <Link
                    href="/dashboard"
                    className="block py-2 text-sm text-blue-600 hover:text-blue-800 transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    DASHBOARD
                  </Link>
                  <button
                    onClick={() => {
                      setOpen(false);
                      handleLogout();
                    }}
                    className="block py-2 text-sm text-red-600 hover:text-red-800 transition-colors"
                  >
                    LOGOUT
                  </button>
                </>
              ) : (
                <Link
                  href="/auth"
                  className="block py-2 text-sm text-blue-600 hover:text-blue-800 transition-colors"
                  onClick={() => setOpen(false)}
                >
                  LOGIN
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
