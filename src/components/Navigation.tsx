import { Link, useLocation } from "wouter";
import { User, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const Navigation: React.FC = () => {
  const [location] = useLocation();
  const { isAuthenticated, user, isLoading } = useAuth();

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/courses", label: "Courses" },
    { href: "/achievements", label: "Achievements" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="floating-nav glass-morphism" data-testid="navigation">
      <div className="flex items-center space-x-6">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`text-white hover:text-electric transition-colors ${
              location === item.href ? "text-electric" : ""
            }`}
            data-testid={`nav-link-${item.label.toLowerCase()}`}
          >
            {item.label}
          </Link>
        ))}
        
        {!isLoading && (
          isAuthenticated && user ? (
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                {user.profileImageUrl && (
                  <img 
                    src={user.profileImageUrl} 
                    alt="Profile" 
                    className="w-8 h-8 rounded-full object-cover"
                  />
                )}
                <span className="text-white text-sm">
                  {user.firstName || user.email}
                </span>
              </div>
              <button
                onClick={() => window.location.href = "/api/logout"}
                className="pill-button text-white font-medium"
                data-testid="logout-button"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </button>
            </div>
          ) : (
            <Link href="/login">
              <button 
                className="pill-button text-white font-medium"
                data-testid="login-button"
              >
                <User className="w-4 h-4 mr-2" />
                Login
              </button>
            </Link>
          )
        )}
      </div>
    </nav>
  );
};

export default Navigation;
