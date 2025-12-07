import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import friendsLogo from "@/assets/friends-logo.jpg";

export const Header = () => {
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <header className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <img 
            src={friendsLogo} 
            alt="Friends Group Logo" 
            className="w-16 h-16 md:w-20 md:h-20 rounded-xl object-cover shadow-lg animate-float"
          />
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              Friends Group
            </h1>
            {user && (
              <p className="text-sm text-muted-foreground mt-1">
                {user.email}
              </p>
            )}
          </div>
        </div>
        {user && (
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleSignOut}
            className="flex items-center gap-2"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        )}
      </div>
      <p className="text-lg text-muted-foreground max-w-md">
        Plan your next game with friends. Pick a date, choose a sport, and let's play! 🎯
      </p>
    </header>
  );
};
