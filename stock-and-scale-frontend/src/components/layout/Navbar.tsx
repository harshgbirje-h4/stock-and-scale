import { Link, useNavigate } from 'react-router-dom';
import { Scale, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import NotificationCenter from './NotificationCenter';
import { useApp } from '@/context/AppContext';

export default function Navbar() {
  const { currentUser, logout } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const roleHome: Record<string, string> = {
    FARMER: '/farmer/dashboard',
    REVIEWER: '/reviewer/dashboard',
    BUYER: '/buyer/dashboard',
    ADMIN: '/admin/dashboard',
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Link to={currentUser ? roleHome[currentUser.role] : '/'} className="flex items-center space-x-2">
            <Scale className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl tracking-tight">
              Stock<span className="text-primary">&</span>Scale
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-3">
          {currentUser ? (
            <>
              <NotificationCenter />
              <div className="hidden sm:flex flex-col items-end leading-tight">
                <span className="text-sm font-semibold">{currentUser.name}</span>
                <span className="text-xs text-muted-foreground">{currentUser.role}</span>
              </div>
              <Button variant="outline" size="icon" onClick={handleLogout} title="Log out">
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <>
              <Link to="/marketplace">
                <Button variant="ghost">Marketplace</Button>
              </Link>
              <Link to="/login">
                <Button className="ml-2">Demo Login</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
