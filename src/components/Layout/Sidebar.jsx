import { NavLink } from 'react-router-dom'
import { 
  FiGrid, 
  FiUser, 
  FiTrendingUp, 
  FiSettings, 
  FiLink 
} from 'react-icons/fi'

const Sidebar = () => {
  const navItems = [
    { path: '/dashboard', icon: FiGrid, label: 'Dashboard' },
    { path: '/leads', icon: FiUser, label: 'Leads' },
    { path: '/activities', icon: FiTrendingUp, label: 'Activities' },
    { path: '/integrations', icon: FiLink, label: 'Integrations' },
    { path: '/settings', icon: FiSettings, label: 'Settings' },
  ]

  return (
    <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-white border-r border-gray-200 overflow-y-auto">
      <nav className="p-4">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-primary-50 text-primary-600 font-medium'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`
                  }
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar

