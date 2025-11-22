import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Filter, Search, Clock, Star } from "lucide-react";

const genres = ["All", "Action", "Comedy", "Drama", "Horror", "Romance", "Sci-Fi"];

const movies = [
  { id: 1, title: "Movies Title 1", genre: "Romance", duration: "95min", rating: 4.1 },
  { id: 2, title: "Movies Title 2", genre: "Comedy", duration: "177min", rating: 4.6 },
  { id: 3, title: "Movies Title 3", genre: "Action", duration: "95min", rating: 4.9 },
  { id: 4, title: "Movies Title 4", genre: "All", duration: "129min", rating: 4.7 },
  { id: 5, title: "Movies Title 5", genre: "Drama", duration: "142min", rating: 4.3 },
  { id: 6, title: "Movies Title 6", genre: "Sci-Fi", duration: "155min", rating: 4.8 },
  { id: 7, title: "Movies Title 7", genre: "Horror", duration: "98min", rating: 4.0 },
  { id: 8, title: "Movies Title 8", genre: "Romance", duration: "110min", rating: 4.7 },
];

const Movies = () => {
  const navigate = useNavigate();
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <Header />

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-5xl font-bold mb-2">Explore Movies</h1>
            <p className="text-lg text-muted-foreground">Discover amazing content tailored to your taste</p>
          </div>
          <Button variant="ghost" className="flex items-center gap-2 hover:bg-muted/20 rounded-xl px-4 py-6">
            <Filter className="h-5 w-5" />
            <span className="font-medium">Filters</span>
          </Button>
        </div>

        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search for movies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-14 bg-muted/40 border-none text-foreground placeholder:text-muted-foreground/60 rounded-2xl"
          />
        </div>

        <div className="flex gap-6">
          {/* Sidebar */}
          <aside className="w-64 flex-shrink-0">
            <div className="bg-navy-light/60 backdrop-blur-lg rounded-2xl p-6 sticky top-8">
              <div className="flex items-center gap-2 mb-6">
                <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
                  <Filter className="h-5 w-5 text-primary-foreground" />
                </div>
                <h2 className="text-xl font-semibold">Genres</h2>
              </div>
              <nav className="space-y-2">
                {genres.map((genre) => (
                  <button
                    key={genre}
                    onClick={() => setSelectedGenre(genre)}
                    className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-all ${
                      selectedGenre === genre
                        ? "bg-primary text-primary-foreground shadow-lg"
                        : "hover:bg-muted/20 text-muted-foreground"
                    }`}
                  >
                    {genre}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-1">All Results</h2>
              <p className="text-muted-foreground">({movies.length} items)</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {movies.map((movie) => (
                <article
                  key={movie.id}
                  onClick={() => navigate("/content/1")}
                  className="group cursor-pointer"
                >
                  <div className="bg-card rounded-2xl overflow-hidden mb-4 aspect-[2/3] bg-muted/40 flex items-center justify-center relative transition-all group-hover:scale-105 group-hover:shadow-2xl">
                    <div className="text-6xl text-muted-foreground/20">🎬</div>
                    <div className="absolute top-3 right-3 bg-primary px-3 py-1 rounded-full flex items-center gap-1">
                      <Star className="h-4 w-4 fill-current text-primary-foreground" />
                      <span className="text-sm font-bold text-primary-foreground">{movie.rating}</span>
                    </div>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{movie.title}</h3>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="px-3 py-1 rounded-full bg-primary/20 text-primary font-medium">
                      {movie.genre}
                    </span>
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      {movie.duration}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </main>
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

export default Movies;
