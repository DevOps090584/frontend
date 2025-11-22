import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ArrowLeft, Edit, User, Mail, Calendar, MapPin, Bell, Play, Settings, Award, Eye, Trophy, Heart, Clock } from "lucide-react";

const Profile = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <Header />

        {/* Profile Header */}
        <div className="bg-navy-light/60 backdrop-blur-lg rounded-2xl p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative">
              <Avatar className="h-40 w-40">
                <AvatarFallback className="bg-primary text-primary-foreground text-5xl font-bold">
                  AM
                </AvatarFallback>
              </Avatar>
              <button className="absolute bottom-0 right-0 h-12 w-12 rounded-full bg-muted/80 hover:bg-muted flex items-center justify-center transition-colors">
                <Edit className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl font-bold mb-2">Alex Morgan</h1>
              <p className="text-lg text-muted-foreground mb-4">Entertainment Enthusiast • Premium Member</p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-6">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Eye className="h-5 w-5 text-primary mr-2" />
                    <span className="text-3xl font-bold">42</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Watchlist</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Trophy className="h-5 w-5 text-primary mr-2" />
                    <span className="text-3xl font-bold">187</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Completed</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Heart className="h-5 w-5 text-primary mr-2" />
                    <span className="text-3xl font-bold">28</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Favorites</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Clock className="h-5 w-5 text-primary mr-2" />
                    <span className="text-3xl font-bold">264</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Hours Watched</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Account Information */}
          <div className="bg-navy-light/60 backdrop-blur-lg rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-6">
              <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
                <User className="h-5 w-5 text-primary-foreground" />
              </div>
              <h2 className="text-2xl font-semibold">Account Information</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-muted/40 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2 text-primary">
                  <User className="h-4 w-4" />
                  <span className="text-sm font-medium">Full Name</span>
                </div>
                <p className="font-semibold">Alex Morgan</p>
              </div>

              <div className="bg-muted/40 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2 text-primary">
                  <Mail className="h-4 w-4" />
                  <span className="text-sm font-medium">Email Address</span>
                </div>
                <p className="font-semibold">alex.morgan@email.com</p>
              </div>

              <div className="bg-muted/40 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2 text-primary">
                  <Calendar className="h-4 w-4" />
                  <span className="text-sm font-medium">Member Since</span>
                </div>
                <p className="font-semibold">January 2024</p>
              </div>

              <div className="bg-muted/40 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2 text-primary">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm font-medium">Location</span>
                </div>
                <p className="font-semibold">San Francisco, CA</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground py-6 rounded-xl flex items-center justify-center gap-2">
                <Edit className="h-5 w-5" />
                <span className="font-medium">Edit Profile</span>
              </Button>
              <Button variant="outline" className="flex-1 border-border/50 hover:bg-muted/20 py-6 rounded-xl">
                <span className="font-medium">Change Password</span>
              </Button>
            </div>
          </div>

          {/* Preferences */}
          <div className="bg-navy-light/60 backdrop-blur-lg rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-6">
              <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                <Settings className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-semibold">Preferences</h2>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between p-4 bg-muted/40 rounded-xl">
                <div className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-primary" />
                  <span className="font-medium">Email Notifications</span>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between p-4 bg-muted/40 rounded-xl">
                <div className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-primary" />
                  <span className="font-medium">Push Notifications</span>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between p-4 bg-muted/40 rounded-xl">
                <div className="flex items-center gap-2">
                  <Play className="h-5 w-5 text-primary" />
                  <span className="font-medium">Auto-play Trailers</span>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between p-4 bg-muted/40 rounded-xl">
                <div className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-primary" />
                  <span className="font-medium">Dark Mode</span>
                </div>
                <Switch defaultChecked />
              </div>
            </div>

            <div className="bg-primary/10 border border-primary/20 rounded-xl p-4">
              <h3 className="text-sm font-bold text-accent mb-1">THIS WEEK</h3>
              <p className="text-3xl font-bold mb-1">18 hours</p>
              <p className="text-sm text-muted-foreground">You're watching 20% more than last week. Keep it up! 💪</p>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-navy-light/60 backdrop-blur-lg rounded-2xl p-6 mb-8">
          <div className="flex items-center gap-2 mb-6">
            <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
              <Award className="h-5 w-5 text-primary-foreground" />
            </div>
            <h2 className="text-2xl font-semibold">Achievements</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className={`aspect-square rounded-2xl flex items-center justify-center ${
                  i <= 4 ? "bg-gradient-orange-gold" : "bg-muted/40"
                }`}
              >
                <Award className={`h-12 w-12 ${i <= 4 ? "text-navy" : "text-muted-foreground"}`} />
              </div>
            ))}
          </div>
        </div>

        <Button
          onClick={() => navigate("/home")}
          variant="ghost"
          className="fixed bottom-8 left-8 flex items-center gap-2 hover:bg-navy-light/80 backdrop-blur-lg rounded-xl px-6 py-6 shadow-2xl"
        >
          <ArrowLeft className="h-5 w-5" />
          <span className="font-medium">Back to Home</span>
        </Button>
      </div>
    </div>
  );
};

export default Profile;
