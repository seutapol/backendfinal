import { Link, Outlet, useLocation, useNavigate } from 'react-router';
import { Search, Menu, X, LogOut, User } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'Басты бет' },
    { path: '/grants', label: 'Гранттар' },
    { path: '/scholarships', label: 'Стипендиялар' },
    { path: '/competitions', label: 'Байқаулар' },
    { path: '/categories', label: 'Санаттар' },
    { path: '/about', label: 'Біз туралы' },
    { path: '/contact', label: 'Байланыс' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Search className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-semibold text-gray-900">Funding Aggregator</span>
            </Link>

            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link key={link.path} to={link.path}
                  className={`transition-colors ${isActive(link.path) ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'}`}>
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              {user ? (
                <>
                  {user.role === 'admin' && (
                    <Link to="/admin" className="text-gray-700 hover:text-blue-600">
                      <User className="w-5 h-5" />
                    </Link>
                  )}
                  <span className="text-sm text-gray-600">
                    👋 {user.name}
                    {user.role === 'admin' && (
                      <span className="ml-1 text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">Әкімші</span>
                    )}
                  </span>
                  <button onClick={() => { logout(); navigate('/'); }}
                    className="flex items-center gap-1 text-gray-600 hover:text-red-500 text-sm">
                    <LogOut className="w-4 h-4" /> Шығу
                  </button>
                </>
              ) : (
                <Link to="/login" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  Кіру
                </Link>
              )}
            </div>

            <button className="md:hidden text-gray-700" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <nav className="md:hidden py-4 border-t border-gray-200">
              {navLinks.map((link) => (
                <Link key={link.path} to={link.path}
                  className={`block py-2 ${isActive(link.path) ? 'text-blue-600' : 'text-gray-700'}`}
                  onClick={() => setMobileMenuOpen(false)}>
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 mt-4 border-t border-gray-200">
                {user ? (
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">👋 {user.name}</p>
                    <button onClick={() => { logout(); navigate('/'); setMobileMenuOpen(false); }}
                      className="w-full text-left py-2 text-red-500">Шығу</button>
                  </div>
                ) : (
                  <Link to="/login" onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-center bg-blue-600 text-white px-4 py-2 rounded-lg">
                    Кіру
                  </Link>
                )}
              </div>
            </nav>
          )}
        </div>
      </header>

      <main><Outlet /></main>

      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Search className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-semibold">Funding Aggregator</span>
              </div>
              <p className="text-gray-400">Гранттар мен стипендияларды бір жерден табыңыз.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Сілтемелер</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/grants" className="hover:text-white">Гранттар</Link></li>
                <li><Link to="/scholarships" className="hover:text-white">Стипендиялар</Link></li>
                <li><Link to="/competitions" className="hover:text-white">Байқаулар</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Қолдау</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/about" className="hover:text-white">Біз туралы</Link></li>
                <li><Link to="/contact" className="hover:text-white">Байланыс</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2026 Funding Aggregator.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
