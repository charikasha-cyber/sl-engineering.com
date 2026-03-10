import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../App";
import { Button } from "../components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "../components/ui/sheet";
import { 
  Anchor, 
  Menu, 
  User, 
  LogOut, 
  LayoutDashboard, 
  Bell,
  Search,
  ChevronDown
} from "lucide-react";
import { useState, useEffect } from "react";
import axios from "axios";
import { API } from "../App";

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (isAuthenticated) {
      fetchNotifications();
    }
  }, [isAuthenticated]);

  const fetchNotifications = async () => {
    try {
      const response = await axios.get(`${API}/notifications`, {
        withCredentials: true,
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });
      setNotifications(response.data.notifications.slice(0, 5));
      setUnreadCount(response.data.unread_count);
    } catch (error) {
      console.error("Failed to fetch notifications");
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const NavLinks = () => (
    <>
      <Link 
        to="/suppliers" 
        className="text-foreground/80 hover:text-foreground transition-colors font-medium"
        data-testid="nav-suppliers"
      >
        Suppliers
      </Link>
      <Link 
        to="/categories" 
        className="text-foreground/80 hover:text-foreground transition-colors font-medium"
        data-testid="nav-categories"
      >
        Categories
      </Link>
      <Link 
        to="/rfqs" 
        className="text-foreground/80 hover:text-foreground transition-colors font-medium"
        data-testid="nav-rfqs"
      >
        RFQs
      </Link>
      <Link 
        to="/pricing" 
        className="text-foreground/80 hover:text-foreground transition-colors font-medium"
        data-testid="nav-pricing"
      >
        Pricing
      </Link>
    </>
  );

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2" data-testid="nav-logo">
            <div className="bg-primary p-2 rounded-sm">
              <Anchor className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-heading text-xl font-bold tracking-tight uppercase text-primary">
              MarineTrade
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <NavLinks />
          </div>

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearch} className="hidden lg:flex items-center">
            <div className="relative">
              <input
                type="text"
                placeholder="Search suppliers, parts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-10 pr-4 py-2 text-sm border-2 border-input bg-background focus:border-accent focus:ring-0 outline-none"
                data-testid="nav-search-input"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>
          </form>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                {/* Notifications */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="relative" data-testid="nav-notifications">
                      <Bell className="h-5 w-5" />
                      {unreadCount > 0 && (
                        <span className="absolute -top-1 -right-1 h-5 w-5 bg-accent text-white text-xs rounded-full flex items-center justify-center">
                          {unreadCount}
                        </span>
                      )}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-80">
                    <div className="p-2 font-semibold border-b">Notifications</div>
                    {notifications.length > 0 ? (
                      notifications.map((notif) => (
                        <DropdownMenuItem 
                          key={notif.notification_id}
                          onClick={() => notif.link && navigate(notif.link)}
                          className={`flex flex-col items-start p-3 ${!notif.is_read ? 'bg-muted/50' : ''}`}
                        >
                          <span className="font-medium text-sm">{notif.title}</span>
                          <span className="text-xs text-muted-foreground">{notif.message}</span>
                        </DropdownMenuItem>
                      ))
                    ) : (
                      <div className="p-4 text-center text-muted-foreground text-sm">
                        No notifications
                      </div>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* User Menu */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center gap-2" data-testid="nav-user-menu">
                      <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                        {user?.picture ? (
                          <img src={user.picture} alt="" className="h-8 w-8 rounded-full" />
                        ) : (
                          <User className="h-4 w-4 text-primary-foreground" />
                        )}
                      </div>
                      <span className="hidden sm:block font-medium">{user?.name?.split(' ')[0]}</span>
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <div className="p-2">
                      <p className="font-semibold">{user?.name}</p>
                      <p className="text-sm text-muted-foreground">{user?.email}</p>
                      <p className="text-xs text-accent font-medium uppercase mt-1">{user?.role}</p>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => navigate('/dashboard')} data-testid="nav-dashboard-link">
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      Dashboard
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="text-destructive" data-testid="nav-logout">
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Button 
                  variant="ghost" 
                  onClick={() => navigate('/login')}
                  data-testid="nav-login"
                >
                  Login
                </Button>
                <Button 
                  className="bg-accent text-white hover:bg-accent/90 font-bold uppercase tracking-wider"
                  onClick={() => navigate('/register')}
                  data-testid="nav-register"
                >
                  Register
                </Button>
              </div>
            )}

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon" data-testid="nav-mobile-menu">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col gap-6 mt-8">
                  {/* Mobile Search */}
                  <form onSubmit={handleSearch}>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 text-sm border-2 border-input bg-background"
                      />
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    </div>
                  </form>
                  
                  <div className="flex flex-col gap-4">
                    <Link to="/suppliers" className="text-lg font-medium">Suppliers</Link>
                    <Link to="/categories" className="text-lg font-medium">Categories</Link>
                    <Link to="/rfqs" className="text-lg font-medium">RFQs</Link>
                    <Link to="/pricing" className="text-lg font-medium">Pricing</Link>
                  </div>

                  {!isAuthenticated && (
                    <div className="flex flex-col gap-2 mt-4">
                      <Button variant="outline" onClick={() => navigate('/login')}>Login</Button>
                      <Button className="bg-accent text-white" onClick={() => navigate('/register')}>Register</Button>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
