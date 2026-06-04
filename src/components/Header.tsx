import { useState, useEffect } from 'react';
import { FaSearch, FaTimes } from 'react-icons/fa';

interface HeaderProps {
  onSearch: (query: string) => void;
}

const Header = ({ onSearch }: HeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  const handleSearchToggle = () => {
    setShowSearch(!showSearch);
    if (showSearch && searchQuery) {
      setSearchQuery('');
      onSearch('');
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-black/95 backdrop-blur-md shadow-2xl' 
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-4 md:px-8 lg:px-12 py-4 md:py-5">
        {/* Logo e navegação */}
        <div className="flex items-center space-x-8 lg:space-x-12">
          <h1 className="text-red-600 text-2xl md:text-3xl lg:text-4xl font-black cursor-pointer tracking-tighter hover:text-red-500 transition-colors">
            ACTIONFLIX
          </h1>
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <a href="#" className="text-sm lg:text-base font-semibold hover:text-red-500 transition-colors relative group">
              Início
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-600 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#" className="text-sm lg:text-base font-semibold hover:text-red-500 transition-colors relative group">
              Filmes
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-600 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#" className="text-sm lg:text-base font-semibold hover:text-red-500 transition-colors relative group">
              Heróis
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-600 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#" className="text-sm lg:text-base font-semibold hover:text-red-500 transition-colors relative group">
              Ação
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-600 group-hover:w-full transition-all duration-300"></span>
            </a>
          </nav>
        </div>

        {/* Busca */}
        <div className="flex items-center space-x-4">
          <form
            onSubmit={handleSearchSubmit}
            className={`flex items-center transition-all duration-300 ${
              showSearch ? 'w-48 md:w-72' : 'w-10'
            }`}
          >
            {showSearch && (
              <div className="relative flex-1">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar filmes..."
                  className="bg-gray-900/90 backdrop-blur-sm border-2 border-gray-700 focus:border-red-600 text-white px-4 py-2.5 text-sm w-full outline-none rounded-lg transition-all"
                  autoFocus
                />
              </div>
            )}
            <button
              type="button"
              onClick={handleSearchToggle}
              className="p-2.5 hover:bg-red-600 rounded-lg transition-all duration-300 ml-2"
            >
              {showSearch ? <FaTimes className="text-xl" /> : <FaSearch className="text-xl" />}
            </button>
          </form>

          {/* Avatar */}
          <div className="hidden md:flex items-center space-x-3 cursor-pointer group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center text-sm font-bold shadow-lg group-hover:scale-110 transition-transform">
              A
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
