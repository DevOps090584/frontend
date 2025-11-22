import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Play, Trophy, Star, Check, Bookmark, Clock } from "lucide-react";

const ContentDetail = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <Header />

        <div className="flex flex-col lg:flex-row gap-8 mb-8">
          {/* Poster */}
          <div className="w-full lg:w-96 flex-shrink-0">
            <div className="bg-card rounded-2xl overflow-hidden aspect-[2/3] bg-muted/40 flex items-center justify-center relative shadow-2xl">
              <div className="text-8xl text-muted-foreground/20">📺</div>
              <div className="absolute top-4 right-4 bg-primary px-4 py-2 rounded-full flex items-center gap-2">
                <Star className="h-5 w-5 fill-current text-primary-foreground" />
                <span className="text-lg font-bold text-primary-foreground">5.0</span>
              </div>
            </div>
            <div className="mt-4 space-y-3">
              <Button className="w-full bg-navy-lighter hover:bg-navy-lighter/80 flex items-center justify-center gap-2 py-6 rounded-xl">
                <Check className="h-5 w-5" />
                <span className="font-medium">Mark as Watched</span>
              </Button>
              <Button variant="outline" className="w-full border-border/50 hover:bg-muted/20 flex items-center justify-center gap-2 py-6 rounded-xl">
                <Bookmark className="h-5 w-5" />
                <span className="font-medium">Add to Watchlist</span>
              </Button>
            </div>
          </div>

          {/* Content Info */}
          <div className="flex-1">
            <h1 className="text-5xl font-bold mb-4">TV Shows Title 2</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <span className="px-4 py-2 rounded-full bg-destructive/20 text-destructive font-medium">
                Horror
              </span>
              <span className="text-muted-foreground">2024</span>
              <span className="flex items-center gap-1 text-muted-foreground">
                <Clock className="h-4 w-4" />
                172min
              </span>
            </div>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              An epic journey through breathtaking storytelling and unforgettable characters. This
              masterpiece will keep you on the edge of your seat from beginning to end.
            </p>

            <div className="flex gap-4 mb-8">
              <Button 
                onClick={() => alert("Playing content...")}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 rounded-xl flex items-center gap-2 text-lg font-semibold"
              >
                <Play className="h-5 w-5 fill-current" />
                Watch Now
              </Button>
              <Button 
                onClick={() => navigate("/quiz/1")}
                variant="outline" 
                className="border-primary text-primary hover:bg-primary/10 px-8 py-6 rounded-xl flex items-center gap-2 text-lg font-semibold"
              >
                <Trophy className="h-5 w-5" />
                Take Quiz
              </Button>
            </div>

            <Button 
              onClick={() => navigate("/leaderboard/1")}
              variant="ghost" 
              className="w-full bg-navy-lighter/60 hover:bg-navy-lighter/80 px-6 py-6 rounded-xl flex items-center justify-center gap-2 mb-8"
            >
              <Trophy className="h-5 w-5 text-accent" />
              <span className="font-medium">View Leaderboard</span>
            </Button>

            <div className="bg-navy-light/60 backdrop-blur-lg rounded-2xl p-6">
              <h2 className="text-2xl font-semibold mb-4">Cast</h2>
              <div className="flex flex-wrap gap-3">
                {["John Doe", "Jane Smith", "Mike Johnson", "Sarah Williams"].map((actor) => (
                  <span
                    key={actor}
                    className="px-4 py-2 rounded-full bg-muted/40 text-muted-foreground font-medium"
                  >
                    {actor}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentDetail;
