import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircleIcon, SparklesIcon } from "lucide-react";

interface QuestionInterfaceProps {
  onSubmit: (question: string) => void;
  answer?: string;
  isLoading?: boolean;
}

const QuestionInterface: React.FC<QuestionInterfaceProps> = ({ onSubmit, answer, isLoading }) => {
  const [question, setQuestion] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (question.trim()) {
      onSubmit(question.trim());
      setQuestion("");
    }
  };

  const generateCosmicAnswer = (userQuestion: string): string => {
    const responses = [
      `The stars whisper that your question about "${userQuestion.toLowerCase()}" reveals a deep seeking within your soul. The cosmic energies suggest that patience and inner wisdom will guide you to the answer you seek. Trust in the universe's timing.`,
      
      `Your inquiry resonates with the celestial frequencies. The planets align to suggest that the path forward regarding "${userQuestion.toLowerCase()}" requires both courage and contemplation. Listen to your intuition - it holds cosmic wisdom.`,
      
      `The astral plane vibrates with the energy of your question. The universe indicates that "${userQuestion.toLowerCase()}" is part of your spiritual journey. Embrace the lessons that challenges bring, for they are gifts from the cosmos.`,
      
      `Ancient wisdom flows through the stars in response to your question. The cosmic forces suggest that matters concerning "${userQuestion.toLowerCase()}" are best approached with an open heart and clear mind. The answer lies within you.`,
      
      `The celestial bodies dance in harmony with your inquiry. Your question about "${userQuestion.toLowerCase()}" shows your readiness to grow. The universe supports your journey - trust the process and remain open to synchronicities.`
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleQuestionSubmit = (userQuestion: string) => {
    const cosmicAnswer = generateCosmicAnswer(userQuestion);
    onSubmit(cosmicAnswer);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto bg-card/80 backdrop-blur-md border-cosmic-purple/30 shadow-card">
      <CardHeader className="text-center">
        <div className="w-12 h-12 mx-auto bg-gradient-cosmic rounded-full flex items-center justify-center animate-glow mb-4">
          <MessageCircleIcon className="w-6 h-6 text-primary-foreground" />
        </div>
        <CardTitle className="text-2xl bg-gradient-gold bg-clip-text text-transparent">
          Ask the Cosmos
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          Seek guidance from the celestial wisdom of the universe
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="What guidance do you seek from the stars? Ask about love, career, life purpose, or any matter that weighs on your heart..."
              className="min-h-[120px] bg-cosmic-card border-cosmic-purple/30 focus:border-cosmic-purple focus:ring-cosmic-purple/30 resize-none"
              maxLength={500}
            />
            <div className="flex justify-between items-center text-sm text-muted-foreground">
              <span>{question.length}/500 characters</span>
              <span className="flex items-center gap-1">
                <SparklesIcon className="w-3 h-3" />
                Free cosmic consultation
              </span>
            </div>
          </div>

          <Button 
            type="submit" 
            disabled={!question.trim() || isLoading}
            onClick={() => handleQuestionSubmit(question)}
            className="w-full bg-gradient-cosmic hover:scale-105 transition-transform duration-200 shadow-cosmic disabled:opacity-50"
          >
            {isLoading ? "Consulting the Stars..." : "Seek Cosmic Wisdom"}
          </Button>
        </form>

        {answer && (
          <div className="mt-6 p-6 rounded-lg bg-gradient-mystical border border-cosmic-purple/30">
            <h4 className="flex items-center gap-2 text-cosmic-gold font-semibold mb-3">
              <SparklesIcon className="w-5 h-5" />
              Cosmic Guidance
            </h4>
            <p className="text-foreground leading-relaxed text-sm lg:text-base">
              {answer}
            </p>
            <div className="mt-4 pt-4 border-t border-cosmic-purple/20">
              <p className="text-xs text-muted-foreground italic">
                ✨ The universe has spoken through celestial wisdom and ancient knowledge
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default QuestionInterface;