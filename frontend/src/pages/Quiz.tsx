import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const questions = [
  {
    id: 1,
    question: "Who was the main protagonist in this story?",
    options: ["Alex Morgan", "John Doe", "Sarah Williams", "Mike Johnson"],
  },
  {
    id: 2,
    question: "What was the main theme of the story?",
    options: ["Adventure", "Romance", "Mystery", "Comedy"],
  },
  {
    id: 3,
    question: "Where did the story take place?",
    options: ["New York", "Los Angeles", "Chicago", "Miami"],
  },
  {
    id: 4,
    question: "What year was this released?",
    options: ["2024", "2023", "2022", "2021"],
  },
  {
    id: 5,
    question: "Who directed this masterpiece?",
    options: ["Steven Spielberg", "Christopher Nolan", "Martin Scorsese", "Quentin Tarantino"],
  },
];

const Quiz = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      navigate("/leaderboard/1");
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedAnswer(null);
    }
  };

  const options = ["A", "B", "C", "D"];

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <Header />

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">Movies Title 5 Quiz</h1>
          <p className="text-lg text-muted-foreground">Test your knowledge about this content</p>
        </div>

        <div className="bg-navy-light/60 backdrop-blur-lg rounded-2xl p-8 mb-6">
          <div className="flex items-center justify-between mb-6">
            <span className="text-sm text-muted-foreground">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span className="text-sm font-bold text-primary">{Math.round(progress)}% Complete</span>
          </div>

          <Progress value={progress} className="mb-8 h-2 bg-muted" />

          <div className="bg-navy-lighter/80 rounded-2xl p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-6">{questions[currentQuestion].question}</h2>

            <div className="space-y-4">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedAnswer(option)}
                  className={`w-full text-left p-6 rounded-xl font-medium transition-all flex items-center gap-4 ${
                    selectedAnswer === option
                      ? "bg-primary text-primary-foreground shadow-lg scale-[1.02]"
                      : "bg-muted/40 hover:bg-muted/60 text-foreground"
                  }`}
                >
                  <span className={`flex items-center justify-center h-10 w-10 rounded-full font-bold flex-shrink-0 ${
                    selectedAnswer === option
                      ? "bg-primary-foreground text-primary"
                      : "bg-muted text-muted-foreground"
                  }`}>
                    {options[index]}
                  </span>
                  <span>{option}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <Button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              variant="ghost"
              className="px-8 py-6 rounded-xl disabled:opacity-50"
            >
              Previous
            </Button>

            <div className="flex gap-2">
              {questions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentQuestion(index)}
                  className={`h-10 w-10 rounded-full font-medium transition-all ${
                    currentQuestion === index
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted/40 text-muted-foreground hover:bg-muted/60"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>

            <Button
              onClick={handleNext}
              disabled={!selectedAnswer}
              className="px-8 py-6 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
            >
              {currentQuestion === questions.length - 1 ? "Submit" : "Next Question"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
