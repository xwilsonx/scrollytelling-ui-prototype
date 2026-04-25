import { NavLink } from 'react-router-dom';
import { Settings, Tv } from 'lucide-react';
import { cn } from '../lib/utils';

export function Navigation() {
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
      <nav className="flex items-center gap-1 p-1 bg-black/50 backdrop-blur-md rounded-full border border-white/10 shadow-2xl">
        <NavLink
          to="/"
          className={({ isActive }) =>
            cn(
              'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300',
              isActive
                ? 'bg-white text-black'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            )
          }
        >
          <Tv className="w-4 h-4" />
          <span>Presentation</span>
        </NavLink>
        <NavLink
          to="/admin"
          className={({ isActive }) =>
            cn(
              'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300',
              isActive
                ? 'bg-white text-black'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            )
          }
        >
          <Settings className="w-4 h-4" />
          <span>Management</span>
        </NavLink>
      </nav>
    </div>
  );
}
