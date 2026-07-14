import { Link, useLocation } from 'react-router-dom';
import { 
  FiHome, 
  FiBriefcase, 
  FiBarChart2, 
  FiCalendar, 
  FiSettings 
} from 'react-icons/fi';

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: FiHome, label: 'Dashboard' },
    { path: '/applications', icon: FiBriefcase, label: 'Applications' },
    { path: '/analytics', icon: FiBarChart2, label: 'Analytics' },
    { path: '/calendar', icon: FiCalendar, label: 'Calendar' },
    { path: '/settings', icon: FiSettings, label: 'Settings' },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 fixed h-full z-10">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Job Tracker
        </h1>
      </div>
      <nav className="mt-6 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center px-6 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400 border-r-4 border-primary-600'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              <Icon className="mr-3 h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-6 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center text-white font-medium">
            JD
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">John Doe</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">john.doe@example.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
