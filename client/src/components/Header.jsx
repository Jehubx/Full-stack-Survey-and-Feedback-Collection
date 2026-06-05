import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiMenu, FiX, FiPlus, FiCreditCard } from "react-icons/fi";
import Payment from "./Payment";

function Header() {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to={isAuthenticated ? "/surveys" : "/"} className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">SF</span>
            </div>
            <span className="text-xl font-bold text-gray-900">Seamless Feedback</span>
          </Link>

          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-primary-50 text-primary-700 rounded-full text-sm font-medium">
                  <FiCreditCard className="w-4 h-4" />
                  <span>{user?.credits || 0} Credits</span>
                </div>
                <Link to="/surveys/new" className="btn-primary gap-2">
                  <FiPlus className="w-4 h-4" />
                  New Survey
                </Link>
                <Payment />
                <div className="flex items-center gap-3 ml-4 pl-4 border-l border-gray-200">
                  {user?.avatar && (
                    <img
                      src={user.avatar}
                      alt={user.displayName}
                      className="w-8 h-8 rounded-full"
                    />
                  )}
                  <span className="text-sm font-medium text-gray-700">{user?.displayName}</span>
                  <a href="/api/logout" className="text-sm text-gray-500 hover:text-gray-700">
                    Logout
                  </a>
                </div>
              </>
            ) : (
              <a href="/auth/google" className="btn-primary gap-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Sign in with Google
              </a>
            )}
          </div>

          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <FiX className="w-6 h-6" />
            ) : (
              <FiMenu className="w-6 h-6" />
            )}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            {isAuthenticated ? (
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 px-3 py-2">
                  {user?.avatar && (
                    <img src={user.avatar} alt={user.displayName} className="w-8 h-8 rounded-full" />
                  )}
                  <div>
                    <p className="font-medium text-gray-900">{user?.displayName}</p>
                    <p className="text-sm text-gray-500">{user?.credits || 0} Credits</p>
                  </div>
                </div>
                <Link to="/surveys/new" className="btn-primary justify-center gap-2">
                  <FiPlus className="w-4 h-4" />
                  New Survey
                </Link>
                <Payment />
                <a href="/api/logout" className="btn-secondary justify-center">
                  Logout
                </a>
              </div>
            ) : (
              <a href="/auth/google" className="btn-primary w-full justify-center gap-2">
                Sign in with Google
              </a>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}

export default Header;
