import Header from "@/components/Header";
import { Trophy, Medal, Award, Star } from "lucide-react";

const rankings = [
  { rank: 1, name: "Sarah Johnson", initials: "SJ", score: 5, time: "2:45", icon: Trophy, color: "gold" },
  { rank: 2, name: "Michael Chen", initials: "MC", score: 5, time: "3:12", icon: Medal, color: "silver" },
  { rank: 3, name: "Emily Davis", initials: "ED", score: 5, time: "3:28", icon: Award, color: "bronze" },
  { rank: 4, name: "Alex Morgan", initials: "AM", score: 4, time: "2:58", isCurrentUser: true },
  { rank: 5, name: "David Wilson", initials: "DW", score: 4, time: "3:45" },
  { rank: 6, name: "Lisa Anderson", initials: "LA", score: 4, time: "4:02" },
  { rank: 7, name: "James Taylor", initials: "JT", score: 4, time: "4:15" },
];

const Leaderboard = () => {
  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <Header />

        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary mb-4">
            <Trophy className="h-10 w-10 text-primary-foreground" />
          </div>
          <h1 className="text-5xl font-bold mb-2">Leaderboard</h1>
          <p className="text-lg text-muted-foreground">Movies Title 1 Quiz Rankings</p>
        </div>

        {/* Top 3 Podium */}
        <div className="flex items-end justify-center gap-6 mb-12">
          {/* 2nd Place */}
          <div className="flex flex-col items-center">
            <div className="bg-navy-light border-2 border-border/50 rounded-2xl p-6 w-64 mb-4 hover:scale-105 transition-transform">
              <div className="flex items-center justify-center mb-4">
                <div className="h-12 w-12 rounded-full bg-muted/60 flex items-center justify-center">
                  <Medal className="h-6 w-6 text-muted-foreground" />
                </div>
              </div>
              <div className="flex items-center justify-center mb-3">
                <div className="h-16 w-16 rounded-full bg-muted/60 flex items-center justify-center">
                  <span className="text-2xl font-bold text-foreground">{rankings[1].initials}</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-center mb-2">{rankings[1].name}</h3>
              <p className="text-3xl font-bold text-center text-primary">
                {rankings[1].score}/5
              </p>
            </div>
            <div className="h-12 w-12 rounded-full bg-muted/60 flex items-center justify-center text-2xl font-bold">
              2
            </div>
          </div>

          {/* 1st Place */}
          <div className="flex flex-col items-center -mt-8">
            <div className="bg-gradient-to-br from-gold to-accent border-4 border-accent rounded-2xl p-6 w-64 mb-4 shadow-2xl hover:scale-105 transition-transform">
              <div className="flex items-center justify-center mb-4">
                <div className="h-12 w-12 rounded-full bg-accent flex items-center justify-center">
                  <Trophy className="h-6 w-6 text-accent-foreground" />
                </div>
              </div>
              <div className="flex items-center justify-center mb-3">
                <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary-foreground">{rankings[0].initials}</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-center mb-2 text-navy">{rankings[0].name}</h3>
              <p className="text-3xl font-bold text-center text-navy">
                {rankings[0].score}/5
              </p>
            </div>
            <div className="h-12 w-12 rounded-full bg-accent flex items-center justify-center text-2xl font-bold text-accent-foreground">
              1
            </div>
          </div>

          {/* 3rd Place */}
          <div className="flex flex-col items-center">
            <div className="bg-navy-light border-2 border-border/50 rounded-2xl p-6 w-64 mb-4 hover:scale-105 transition-transform">
              <div className="flex items-center justify-center mb-4">
                <div className="h-12 w-12 rounded-full bg-primary/60 flex items-center justify-center">
                  <Award className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div className="flex items-center justify-center mb-3">
                <div className="h-16 w-16 rounded-full bg-primary/60 flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary-foreground">{rankings[2].initials}</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-center mb-2">{rankings[2].name}</h3>
              <p className="text-3xl font-bold text-center text-primary">
                {rankings[2].score}/5
              </p>
            </div>
            <div className="h-12 w-12 rounded-full bg-primary/60 flex items-center justify-center text-2xl font-bold">
              3
            </div>
          </div>
        </div>

        {/* All Rankings */}
        <div className="bg-navy-light/60 backdrop-blur-lg rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <Trophy className="h-6 w-6 text-accent" />
            <h2 className="text-2xl font-semibold">All Rankings</h2>
          </div>

          <div className="space-y-3">
            {rankings.map((ranking) => (
              <div
                key={ranking.rank}
                className={`flex items-center justify-between p-4 rounded-xl transition-all ${
                  ranking.isCurrentUser
                    ? "bg-primary/20 border-2 border-primary scale-[1.02]"
                    : "bg-muted/40 hover:bg-muted/60"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`h-12 w-12 rounded-full flex items-center justify-center ${
                    ranking.rank <= 3 ? "bg-accent" : "bg-muted"
                  }`}>
                    {ranking.rank <= 3 ? (
                      <Trophy className="h-6 w-6 text-accent-foreground" />
                    ) : (
                      <span className="font-bold">{ranking.rank}</span>
                    )}
                  </div>
                  <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center">
                    <span className="font-bold text-primary-foreground">{ranking.initials}</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{ranking.name}</h3>
                      {ranking.isCurrentUser && (
                        <span className="px-2 py-0.5 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                          YOU
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">Completed in {ranking.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-primary">
                  <Star className="h-5 w-5 fill-current" />
                  <span className="text-xl font-bold">{ranking.score}</span>
                  <span className="text-muted-foreground">/5</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
