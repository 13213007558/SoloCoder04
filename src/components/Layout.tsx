import { Link, useLocation } from 'react-router-dom'
import { Calendar, User, Home } from 'lucide-react'

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation()

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/'
    }
    return location.pathname.startsWith(path)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <Calendar className="w-8 h-8 text-primary-600" />
              <span className="text-xl font-bold text-gray-900">活动报名系统</span>
            </Link>

            <nav className="hidden md:flex space-x-8">
              <Link
                to="/"
                className={`flex items-center space-x-1 px-1 py-2 text-sm font-medium transition-colors ${
                  isActive('/')
                    ? 'text-primary-600 border-b-2 border-primary-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Home className="w-4 h-4" />
                <span>首页</span>
              </Link>

              <Link
                to="/my-registrations"
                className={`flex items-center space-x-1 px-1 py-2 text-sm font-medium transition-colors ${
                  isActive('/my-registrations')
                    ? 'text-primary-600 border-b-2 border-primary-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <User className="w-4 h-4" />
                <span>我的报名</span>
              </Link>
            </nav>

            <nav className="md:hidden flex space-x-4">
              <Link
                to="/"
                className={`p-2 rounded-lg transition-colors ${
                  isActive('/')
                    ? 'bg-primary-100 text-primary-600'
                    : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                <Home className="w-5 h-5" />
              </Link>

              <Link
                to="/my-registrations"
                className={`p-2 rounded-lg transition-colors ${
                  isActive('/my-registrations')
                    ? 'bg-primary-100 text-primary-600'
                    : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                <User className="w-5 h-5" />
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-gray-50 border-t border-gray-100 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-500 text-sm">
            <p>© 2024 活动报名系统. 保留所有权利.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
