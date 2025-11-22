import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User, LogOut, Star, ChevronDown } from "lucide-react";

const Header = () => {
  const navigate = useNavigate();
  const [userName] = useState("Alex Morgan");

  return (
    <header className="bg-navy-light/60 backdrop-blur-lg rounded-2xl px-6 py-4 mb-8 shadow-lg">
      <nav className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center">
            <span className="text-2xl font-bold text-primary-foreground">E</span>
          </div>
          <h1 className="text-xl font-semibold">Entertainment Hub</h1>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-3 hover:bg-muted/20 rounded-full px-4 py-6">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                  {userName.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <span className="font-medium">{userName}</span>
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 bg-navy-light border-border/50 p-2">
            <div className="px-2 py-3 border-b border-border/30 mb-2">
              <p className="font-medium">{userName}</p>
              <p className="text-sm text-muted-foreground">Premium Member</p>
              <div className="mt-2 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-accent/20 text-accent text-xs font-semibold">
                <Star className="h-3 w-3 fill-current" />
                PRO
              </div>
            </div>
            <DropdownMenuItem onClick={() => navigate("/profile")} className="cursor-pointer hover:bg-muted/20 rounded-lg py-2">
              <User className="h-4 w-4 mr-2" />
              View Profile
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-border/30" />
            <DropdownMenuItem onClick={() => navigate("/")} className="cursor-pointer hover:bg-destructive/20 text-destructive rounded-lg py-2">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </nav>
    </header>
  );
};

export default Header;
