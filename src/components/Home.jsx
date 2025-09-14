'use client';
import axios from "axios";
import Navbar from "./Navbar";
import { useState, useEffect } from "react";
import Link from "next/link";
import { BookOpen, Database, FileText, Clock } from "lucide-react";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [stats, setStats] = useState({
    articles: 0,
    books: 0,
    journals: 0,
    loading: true
  });
  const [animatedNumbers, setAnimatedNumbers] = useState({
    articles: 0,
    books: 0,
    journals: 0
  });

  // Animated counter while loading
  useEffect(() => {
    let interval;
    if (stats.loading) {
      interval = setInterval(() => {
        setAnimatedNumbers(prev => ({
          articles: Math.floor(Math.random() * 999999) + 100000,
          books: Math.floor(Math.random() * 99999) + 10000,
          journals: Math.floor(Math.random() * 9999) + 1000
        }));
      }, 150);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [stats.loading]);

  // Format numbers
  const formatNumber = (num) => {
    if (num >= 100000) return Math.floor(num / 100000) + "L+";
    if (num >= 1000) return Math.floor(num / 1000) + "K+";
    return num + "+";
  };

  // Fetch counts
  const fetchDOAJCount = async () => {
    try {
      const response = await axios.get('/api/doaj-stats');
      return {
        articles: response.data?.articles || 0,
        journals: response.data?.journals || 0,
        total: response.data?.total || 0
      };
    } catch {
      return { articles: 0, journals: 0, total: 0 };
    }
  };

  const fetchLocalCount = async () => {
    try {
      const response = await axios.get(`/api/journal`);
      const journals = response.data?.journals || [];
      const articleCount = journals.filter(j => j.type && !j.type.toLowerCase().includes('book')).length;
      const bookCount = journals.filter(j => j.type && j.type.toLowerCase().includes('book')).length;
      return { articles: articleCount, books: bookCount, total: journals.length };
    } catch {
      return { articles: 0, books: 0, total: 0 };
    }
  };

  const fetchStats = async () => {
    try {
      const [doajData, localData] = await Promise.all([
        fetchDOAJCount(),
        fetchLocalCount()
      ]);
      setStats({
        articles: localData.articles + doajData.articles,
        books: localData.books,
        journals: doajData.journals,
        loading: false
      });
    } catch {
      setStats(prev => ({ ...prev, loading: false }));
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <>
      <div
        className="h-screen relative overflow-hidden flex flex-col"
        style={{
          backgroundImage: "url('/library.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <Navbar />

        {/* Simple Container with Content - Increased height for text visibility */}
        <div className="relative z-10" style={{ height: '35vh', backgroundColor: 'rgba(0, 188, 212, 0.8)' }}>
          <div className="flex flex-col text-center px-4 sm:px-6 lg:px-8 h-full pt-8">
            <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col justify-start">
              {/* Content Section - Moved to top */}
              <div className="mb-8">
                <p className="text-sm md:text-base text-white font-medium mb-3">
                  Discover the Future of Learning
                </p>

                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
                  Welcome to Nirmal Haloi College
                </h1>

                <p className="text-xs md:text-sm text-gray-100 max-w-2xl mx-auto leading-relaxed">
                  Access millions of academic resources, research papers, and digital collections. 
                  Your gateway to unlimited knowledge in the digital age.
                </p>
              </div>
            </div>
          </div>

          {/* Search Bar - Better positioned */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 z-20 w-full max-w-2xl px-4">
            <div className="flex w-full bg-white rounded-lg overflow-hidden shadow-lg mb-2">
              <input
                type="text"
                placeholder="Search books, articles, research papers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && searchTerm.trim()) {
                    window.location.href = `/search/${searchTerm}`;
                  }
                }}
                className="px-4 py-2.5 w-full text-gray-800 placeholder-gray-500 focus:outline-none text-sm md:text-base"
              />
              <Link
                href={searchTerm.trim() ? `/search/${searchTerm}` : "#"}
                className={`px-5 py-2.5 text-black hover:text-gray-700 transition-all font-bold text-sm md:text-base cursor-pointer ${
                  !searchTerm.trim() ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                SEARCH
              </Link>
            </div>
            
            <div className="text-center">
              <Link
                href="/advanceSearch"
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-all shadow-lg hover:shadow-xl font-medium text-xs"
              >
                Advance Search
              </Link>
            </div>
          </div>
        </div>

        {/* Spacer to push stats down - Adjusted for new height */}
        <div className="flex-1 min-h-0" style={{ minHeight: '100px' }}></div>
      </div>      {/* Stats Section - Adjusted for compact layout */}
      <div className="relative z-20 -mt-12">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 bg-white shadow-xl rounded-lg overflow-hidden">
            {/* Articles */}
            <div className="py-8 px-3 sm:px-4 text-center">
              <div className="text-blue-500 text-3xl mb-3">
                <svg className="w-10 h-10 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
                  <path fillRule="evenodd" d="M4 5a2 2 0 012-2v1a1 1 0 001 1h6a1 1 0 001-1V3a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"/>
                </svg>
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-1">
                115L+
              </h3>
              <p className="text-gray-600 text-xs md:text-sm font-medium">Articles</p>
            </div>
            {/* Books */}
            <div className="py-8 px-3 sm:px-4 text-center border-l border-gray-200">
              <div className="text-blue-500 text-3xl mb-3">
                <svg className="w-10 h-10 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z"/>
                </svg>
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-1">
                0+
              </h3>
              <p className="text-gray-600 text-xs md:text-sm font-medium">Books</p>
            </div>
            {/* Journals */}
            <div className="py-6 px-3 sm:px-4 text-center border-l border-gray-200">
              <div className="text-blue-500 text-3xl mb-2">
                <svg className="w-8 h-8 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm0 2h12v8H4V6z" clipRule="evenodd"/>
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 mb-1">
                21K+
              </h3>
              <p className="text-gray-600 text-xs md:text-sm font-medium">Journals</p>
            </div>
            {/* Access */}
            <div className="py-6 px-3 sm:px-4 text-center border-l border-gray-200">
              <div className="text-blue-500 text-3xl mb-2">
                <svg className="w-8 h-8 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 mb-1">
                24/7
              </h3>
              <p className="text-gray-600 text-xs md:text-sm font-medium">Access Always Available</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
