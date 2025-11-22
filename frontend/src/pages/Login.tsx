import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Film, Facebook, Linkedin } from "lucide-react";
import loginBg from "@/assets/login-background.jpg";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/home");
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-7xl h-[90vh] bg-navy-light/40 backdrop-blur-xl rounded-[2rem] overflow-hidden shadow-2xl flex">
        {/* Left Side - Form */}
        <section className="w-full lg:w-1/2 p-8 md:p-16 flex flex-col justify-center bg-navy-light/60 backdrop-blur-lg">
          <header className="mb-12">
            <h1 className="text-5xl font-bold mb-3">Welcome back!</h1>
            <p className="text-lg text-muted-foreground">Please enter your credentials to continue</p>
          </header>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email Address
              </label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-14 bg-muted/40 border-none text-foreground placeholder:text-muted-foreground/60"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-2">
                Password
              </label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-14 bg-muted/40 border-none text-foreground placeholder:text-muted-foreground/60"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox id="remember" />
                <label htmlFor="remember" className="text-sm text-muted-foreground cursor-pointer">
                  Remember me
                </label>
              </div>
              <a href="#" className="text-sm text-primary hover:text-primary/80 transition-colors">
                Forgot password?
              </a>
            </div>

            <Button type="submit" className="w-full h-14 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl">
              Sign In
            </Button>

            <p className="text-center text-muted-foreground">
              Don't have an account?{" "}
              <a href="#" className="text-primary hover:text-primary/80 font-semibold transition-colors">
                Sign up
              </a>
            </p>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border/50"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-navy-light/60 text-muted-foreground">OR CONTINUE WITH</span>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-muted/40 hover:bg-muted/60">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              </Button>
              <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-muted/40 hover:bg-muted/60">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-muted/40 hover:bg-muted/60">
                <Linkedin className="h-5 w-5" />
              </Button>
            </div>
          </form>
        </section>

        {/* Right Side - Image */}
        <section className="hidden lg:block w-1/2 relative overflow-hidden">
          <img 
            src={loginBg} 
            alt="Mountain landscape at sunset" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-navy-light/20 to-transparent"></div>
        </section>
      </div>
    </main>
  );
};

export default Login;
