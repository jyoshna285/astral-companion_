import { useState } from "react";
import BirthDetailsForm from "@/components/BirthDetailsForm";
import AstrologyReading from "@/components/AstrologyReading";
import QuestionInterface from "@/components/QuestionInterface";
import { Button } from "@/components/ui/button";
import { SparklesIcon, ArrowLeftIcon } from "lucide-react";
import cosmicBackground from "@/assets/cosmic-background.jpg";

interface BirthDetails {
  name: string;
  date: string;
  time: string;
  location: string;
}

type ViewState = "form" | "reading" | "question";

const Index = () => {
  const [currentView, setCurrentView] = useState<ViewState>("form");
  const [birthDetails, setBirthDetails] = useState<BirthDetails | null>(null);
  const [cosmicAnswer, setCosmicAnswer] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  const handleFormSubmit = (details: BirthDetails) => {
    setBirthDetails(details);
    setCurrentView("reading");
  };

  const handleQuestionSubmit = async (answer: string) => {
    setIsLoading(true);
    // Simulate cosmic processing time
    setTimeout(() => {
      setCosmicAnswer(answer);
      setIsLoading(false);
    }, 2000);
  };

  const resetToForm = () => {
    setCurrentView("form");
    setBirthDetails(null);
    setCosmicAnswer("");
  };

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed relative"
      style={{
        backgroundImage: `url(${cosmicBackground})`,
      }}
    >
      {/* Cosmic overlay */}
      <div className="absolute inset-0 bg-gradient-mystical/80"></div>
      
      {/* Floating stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cosmic-glow rounded-full animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="text-center py-8 px-4">
          <h1 className="text-4xl lg:text-6xl font-bold bg-gradient-gold bg-clip-text text-transparent mb-4">
            ✨ Astral Companion ✨
          </h1>
          <p className="text-lg text-cosmic-glow max-w-2xl mx-auto">
            Discover your cosmic destiny through the ancient wisdom of the stars
          </p>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex items-center justify-center px-4 py-8">
          <div className="w-full max-w-4xl">
            {currentView === "form" && (
              <div className="space-y-8">
                <BirthDetailsForm onSubmit={handleFormSubmit} />
                <div className="text-center">
                  <p className="text-cosmic-glow/80 text-sm mb-4">
                    Your birth details help us create a personalized cosmic reading
                  </p>
                </div>
              </div>
            )}

            {currentView === "reading" && birthDetails && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <Button
                    variant="outline"
                    onClick={resetToForm}
                    className="bg-cosmic-card/50 border-cosmic-purple/30 hover:bg-cosmic-card"
                  >
                    <ArrowLeftIcon className="w-4 h-4 mr-2" />
                    New Reading
                  </Button>
                  <Button
                    onClick={() => setCurrentView("question")}
                    className="bg-gradient-cosmic hover:scale-105 transition-transform duration-200 shadow-cosmic"
                  >
                    <SparklesIcon className="w-4 h-4 mr-2" />
                    Ask a Question
                  </Button>
                </div>
                <AstrologyReading birthDetails={birthDetails} />
              </div>
            )}

            {currentView === "question" && (
              <div className="space-y-6">
                <div className="flex justify-center">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentView("reading")}
                    className="bg-cosmic-card/50 border-cosmic-purple/30 hover:bg-cosmic-card"
                  >
                    <ArrowLeftIcon className="w-4 h-4 mr-2" />
                    Back to Reading
                  </Button>
                </div>
                <QuestionInterface
                  onSubmit={handleQuestionSubmit}
                  answer={cosmicAnswer}
                  isLoading={isLoading}
                />
              </div>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="text-center py-6 px-4">
          <p className="text-cosmic-glow/60 text-sm">
            ✨ Guided by celestial wisdom and cosmic energy ✨
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
