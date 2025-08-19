import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StarIcon, SparklesIcon } from "lucide-react";
import crystalBall from "@/assets/crystal-ball.jpg";

interface BirthDetails {
  name: string;
  date: string;
  time: string;
  location: string;
}

interface AstrologyReadingProps {
  birthDetails: BirthDetails;
}

const getZodiacSign = (date: string): string => {
  const birthDate = new Date(date);
  const month = birthDate.getMonth() + 1;
  const day = birthDate.getDate();

  const signs = [
    { sign: "Capricorn", start: [12, 22], end: [1, 19] },
    { sign: "Aquarius", start: [1, 20], end: [2, 18] },
    { sign: "Pisces", start: [2, 19], end: [3, 20] },
    { sign: "Aries", start: [3, 21], end: [4, 19] },
    { sign: "Taurus", start: [4, 20], end: [5, 20] },
    { sign: "Gemini", start: [5, 21], end: [6, 20] },
    { sign: "Cancer", start: [6, 21], end: [7, 22] },
    { sign: "Leo", start: [7, 23], end: [8, 22] },
    { sign: "Virgo", start: [8, 23], end: [9, 22] },
    { sign: "Libra", start: [9, 23], end: [10, 22] },
    { sign: "Scorpio", start: [10, 23], end: [11, 21] },
    { sign: "Sagittarius", start: [11, 22], end: [12, 21] },
  ];

  for (const { sign, start, end } of signs) {
    if (
      (month === start[0] && day >= start[1]) ||
      (month === end[0] && day <= end[1])
    ) {
      return sign;
    }
  }
  return "Capricorn";
};

const getReadingContent = (zodiacSign: string, name: string) => {
  const readings: Record<string, any> = {
    Aries: {
      traits: ["Natural leader", "Energetic", "Pioneering spirit", "Bold"],
      description: "Your fiery nature and pioneering spirit make you a natural born leader. You approach life with enthusiasm and courage.",
      guidance: "Channel your abundant energy into meaningful projects. Your boldness opens doors others fear to approach."
    },
    Taurus: {
      traits: ["Reliable", "Patient", "Practical", "Determined"],
      description: "Your earth sign nature brings stability and practical wisdom to everything you touch. You value security and beauty.",
      guidance: "Trust your instincts about investments and relationships. Your patience will be rewarded with lasting success."
    },
    Gemini: {
      traits: ["Curious", "Adaptable", "Communicative", "Witty"],
      description: "Your quick mind and natural curiosity make you an excellent communicator. You thrive on variety and intellectual stimulation.",
      guidance: "Embrace your versatility but focus on completing important projects. Your words have the power to inspire others."
    },
    Cancer: {
      traits: ["Intuitive", "Caring", "Protective", "Emotional"],
      description: "Your deep emotional intelligence and caring nature make you a natural nurturer. You create safe spaces for others.",
      guidance: "Trust your intuition in important decisions. Your emotional depth is a source of strength, not weakness."
    },
    Leo: {
      traits: ["Confident", "Creative", "Generous", "Charismatic"],
      description: "Your radiant personality and creative spirit naturally draw others to you. You have a gift for inspiring and entertaining.",
      guidance: "Shine your light boldly but remember to share the spotlight. Your generosity multiplies your own success."
    },
    Virgo: {
      traits: ["Analytical", "Helpful", "Perfectionist", "Practical"],
      description: "Your attention to detail and desire to help others makes you invaluable in any situation. You see solutions others miss.",
      guidance: "Balance your perfectionist tendencies with self-compassion. Your helpful nature creates lasting positive impact."
    },
    Libra: {
      traits: ["Diplomatic", "Harmonious", "Artistic", "Fair-minded"],
      description: "Your natural sense of balance and beauty brings harmony to chaotic situations. You see all sides of every story.",
      guidance: "Trust your aesthetic instincts and diplomatic skills. Your ability to create balance is needed in the world."
    },
    Scorpio: {
      traits: ["Intense", "Passionate", "Mysterious", "Transformative"],
      description: "Your depth and intensity give you the power to transform yourself and others. You see beneath surface appearances.",
      guidance: "Embrace your transformative power but use it wisely. Your passion can move mountains when properly directed."
    },
    Sagittarius: {
      traits: ["Adventurous", "Philosophical", "Optimistic", "Free-spirited"],
      description: "Your love of adventure and quest for truth make you a natural explorer. You inspire others to broaden their horizons.",
      guidance: "Follow your wanderlust but stay grounded in your values. Your optimism lights the way for others."
    },
    Capricorn: {
      traits: ["Ambitious", "Disciplined", "Responsible", "Practical"],
      description: "Your determination and practical approach to life ensure steady progress toward your goals. You build lasting foundations.",
      guidance: "Your patience and persistence will be rewarded. Remember to celebrate small victories along your journey to success."
    },
    Aquarius: {
      traits: ["Independent", "Innovative", "Humanitarian", "Eccentric"],
      description: "Your unique perspective and humanitarian spirit make you a visionary. You see possibilities others cannot imagine.",
      guidance: "Trust your unconventional ideas - they may be ahead of their time. Your independence inspires others to be authentic."
    },
    Pisces: {
      traits: ["Compassionate", "Artistic", "Intuitive", "Imaginative"],
      description: "Your deep empathy and artistic nature allow you to connect with others on a profound level. You bring magic to the mundane.",
      guidance: "Trust your intuitive gifts and creative visions. Your compassion heals wounds others cannot even see."
    }
  };

  return readings[zodiacSign] || readings.Capricorn;
};

const AstrologyReading: React.FC<AstrologyReadingProps> = ({ birthDetails }) => {
  const zodiacSign = getZodiacSign(birthDetails.date);
  const reading = getReadingContent(zodiacSign, birthDetails.name);

  return (
    <div className="space-y-6">
      <Card className="bg-card/80 backdrop-blur-md border-cosmic-purple/30 shadow-card">
        <CardHeader className="text-center">
          <div className="w-24 h-24 mx-auto mb-4">
            <img 
              src={crystalBall} 
              alt="Crystal Ball" 
              className="w-full h-full object-cover rounded-full animate-float shadow-glow"
            />
          </div>
          <CardTitle className="text-3xl bg-gradient-gold bg-clip-text text-transparent">
            {birthDetails.name}'s Astrology Reading
          </CardTitle>
          <CardDescription className="text-lg">
            Born under the sign of <Badge variant="secondary" className="bg-gradient-cosmic text-primary-foreground">{zodiacSign}</Badge>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <p className="text-lg text-muted-foreground leading-relaxed">
              {reading.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <h3 className="flex items-center gap-2 text-cosmic-gold font-semibold">
                <StarIcon className="w-5 h-5" />
                Key Traits
              </h3>
              <div className="flex flex-wrap gap-2">
                {reading.traits.map((trait: string, index: number) => (
                  <Badge 
                    key={index} 
                    variant="outline" 
                    className="border-cosmic-purple/50 text-cosmic-glow bg-cosmic-card/50"
                  >
                    {trait}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="flex items-center gap-2 text-cosmic-gold font-semibold">
                <SparklesIcon className="w-5 h-5" />
                Cosmic Guidance
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {reading.guidance}
              </p>
            </div>
          </div>

          <div className="mt-6 p-4 rounded-lg bg-gradient-mystical border border-cosmic-purple/30">
            <h4 className="text-cosmic-gold font-semibold mb-2">Birth Chart Summary</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Birth Date:</span>
                <span className="ml-2 text-foreground">{new Date(birthDetails.date).toLocaleDateString()}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Birth Time:</span>
                <span className="ml-2 text-foreground">{birthDetails.time}</span>
              </div>
              <div className="col-span-2">
                <span className="text-muted-foreground">Location:</span>
                <span className="ml-2 text-foreground">{birthDetails.location}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AstrologyReading;