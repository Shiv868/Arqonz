import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, Users, MessageCircle, Settings, HelpCircle } from 'lucide-react';

const Sidebar: React.FC = () => {
  const navigation = [
    { name: 'Overview', href: '/', icon: LayoutDashboard },
    { name: 'Task', href: '/tasks', icon: CheckSquare },
    { name: 'Mentors', href: '/mentors', icon: Users },
    { name: 'Message', href: '/messages', icon: MessageCircle },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
            <span className="text-white font-bold text-sm">DNX</span>
          </div>
          <span className="text-xl font-semibold text-gray-900">DNX</span>
        </div>
      </div>
      
      <nav className="flex-1 px-4 space-y-1">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                isActive
                  ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`
            }
          >
            <item.icon className="mr-3 h-5 w-5" />
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="p-4">
        <div className="bg-gray-900 rounded-lg p-4 text-center">
          <HelpCircle className="h-8 w-8 text-white mx-auto mb-2" />
          <h3 className="text-white font-medium mb-1">Help Center</h3>
          <p className="text-gray-300 text-xs mb-3">
            Having trouble in Learning.
            Please contact us for more questions.
          </p>
          <button className="w-full bg-white text-gray-900 text-xs py-2 px-4 rounded font-medium hover:bg-gray-100 transition-colors">
            Go To Help Center
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;