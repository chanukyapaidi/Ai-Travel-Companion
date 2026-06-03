import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Home,
  Map,
  Plane,
  MessageCircle,
  Wallet,
  Heart,
  Settings,
  X,
} from 'lucide-react';
import { useUIStore } from '../context/store';
import { cn } from '../utils/cn';

const navItems = [
  { icon: Home, label: 'Dashboard', href: '/dashboard' },
  { icon: Plane, label: 'Trips', href: '/trips' },
  { icon: Map, label: 'Explore', href: '/explore' },
  { icon: MessageCircle, label: 'Chat AI', href: '/chat' },
  { icon: Wallet, label: 'Expenses', href: '/expenses' },
  { icon: Heart, label: 'Favorites', href: '/favorites' },
  { icon: Settings, label: 'Settings', href: '/settings' },
];

export const Sidebar = () => {
  const { sidebarOpen, setSidebarOpen } = useUIStore();
  const location = useLocation();

  return (
    <>
      {sidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 lg:hidden z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <motion.aside
        initial={{ x: -256 }}
        animate={{ x: sidebarOpen ? 0 : -256 }}
        transition={{ type: 'tween', duration: 0.3 }}
        className="fixed left-0 top-16 h-[calc(100vh-64px)] w-64 border-r-2 border-border bg-card p-4 lg:sticky lg:translate-x-0 z-40 overflow-y-auto"
      >
        <button
          onClick={() => setSidebarOpen(false)}
          className="absolute top-4 right-4 lg:hidden p-2 hover:bg-accent/10 rounded-lg"
        >
          <X className="w-5 h-5" />
        </button>

        <nav className="space-y-2 mt-8 lg:mt-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;

            return (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-accent/10 text-foreground'
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </motion.aside>
    </>
  );
};
