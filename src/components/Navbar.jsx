import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Vote, Home, Info, Calendar, HelpCircle, MessageSquare } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Chatbot', path: '/chatbot', icon: MessageSquare },
    { name: 'Timeline', path: '/timeline', icon: Calendar },
    { name: 'FAQ', path: '/faq', icon: HelpCircle },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2 text-brand-primary font-bold text-xl">
            <Vote className="w-8 h-8 text-brand-secondary" />
            <span className="hidden sm:inline">VoteAssist</span>
          </Link>
          
          <div className="flex items-center space-x-1 sm:space-x-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'bg-brand-primary text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span className="hidden md:inline">{item.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
