import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import { Film, Tv, Sparkles, Gamepad2, Star } from "lucide-react";

const categories = [
  {
    id: "movies",
    title: "Movies",
    description: "Discover blockbusters and timeless classics",
    icon: Film,
    gradient: "from-orange via-orange-light to-gold",
  },
  {
    id: "tvshows",
    title: "TV Shows",
    description: "Binge-worthy series from around the world",
    icon: Tv,
    gradient: "from-orange-light via-gold-light to-gold",
  },
  {
    id: "anime",
    title: "Anime",
    description: "Epic stories and stunning animation",
    icon: Sparkles,
    gradient: "from-orange via-orange-light to-gold",
  },
  {
    id: "games",
    title: "Games",
    description: "Latest releases and gaming essentials",
    icon: Gamepad2,
    gradient: "from-gold-light via-gold to-orange-light",
  },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <Header />

        <main className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            What would you like to{" "}
            <span className="bg-gradient-orange-gold bg-clip-text text-transparent">
              explore today?
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Dive into a world of entertainment with personalized recommendations crafted just for you
          </p>
        </main>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => navigate(`/${category.id}`)}
              className={`group relative bg-gradient-to-br ${category.gradient} p-8 rounded-3xl text-left transition-all duration-300 hover:scale-105 hover:shadow-2xl overflow-hidden`}
            >
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-background/30 backdrop-blur-sm mb-4">
                  <category.icon className="h-8 w-8 text-navy" />
                </div>
                <h2 className="text-3xl font-bold text-navy mb-2">{category.title}</h2>
                <p className="text-navy/80 text-lg">{category.description}</p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-background/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
          ))}
        </section>

        <footer className="flex items-center justify-center gap-16 text-center pt-8 border-t border-border/30">
          <div>
            <div className="flex items-center justify-center gap-2 text-accent mb-2">
              <Star className="h-5 w-5 fill-current" />
              <span className="text-3xl font-bold">4+</span>
            </div>
            <p className="text-sm text-muted-foreground">Categories</p>
          </div>
          <div>
            <div className="flex items-center justify-center gap-2 text-accent mb-2">
              <Star className="h-5 w-5 fill-current" />
              <span className="text-3xl font-bold">10K+</span>
            </div>
            <p className="text-sm text-muted-foreground">Content</p>
          </div>
          <div>
            <div className="flex items-center justify-center gap-2 text-accent mb-2">
              <Star className="h-5 w-5 fill-current" />
              <span className="text-3xl font-bold">50K+</span>
            </div>
            <p className="text-sm text-muted-foreground">Users</p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Home;
