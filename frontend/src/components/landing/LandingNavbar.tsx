import { isAuthenticatedState, userState } from '@/store/auth';
import { 
  FileText, 
  LogOut,
  User
} from 'lucide-react';
import { useRecoilValue } from 'recoil';
import { Button } from '../ui/button';
import { Link } from 'react-router-dom';

function LandingNavbar() {
  const isAuthenticated = useRecoilValue(isAuthenticatedState);
  const user = useRecoilValue(userState);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.reload();
  };
  return (
    <nav className="sticky top-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-gray-800">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <FileText className="h-8 w-8 text-blue-500" />
            <span className="text-xl font-bold text-white">PDF Annotator</span>
          </div>

          {/* Navigation Links */}
          <div className="hidden lg:flex items-center space-x-10">
            <a href="#features" className="text-gray-300 hover:text-white transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="text-gray-300 hover:text-white transition-colors">
              How it Works
            </a>
            <a href="#about" className="text-gray-300 hover:text-white transition-colors">
              About
            </a>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center">
            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <div className="hidden md:flex items-center space-x-2 text-gray-300">
                  <User className="h-4 w-4" />
                  <span className="text-sm">{user?.name}</span>
                </div>
                <Button asChild variant="outline" className="bg-gray-700 text-white hover:text-white border-none hover:bg-gray-800">
                  <Link to="/dashboard">Dashboard</Link>
                </Button>
                <Button 
                  onClick={handleLogout}
                  variant="ghost" 
                  className="text-gray-300 hover:text-white hover:bg-gray-800"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Button asChild variant="ghost" className="text-gray-300 hover:text-white hover:bg-gray-800">
                  <Link to="/login">Login</Link>
                </Button>
                <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Link to="/register">Get Started</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
export default LandingNavbar