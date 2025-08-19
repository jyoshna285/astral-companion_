import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarIcon, ClockIcon, MapPinIcon, UserIcon } from "lucide-react";

interface BirthDetails {
  name: string;
  date: string;
  time: string;
  location: string;
}

interface BirthDetailsFormProps {
  onSubmit: (details: BirthDetails) => void;
}

const BirthDetailsForm: React.FC<BirthDetailsFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<BirthDetails>({
    name: "",
    date: "",
    time: "",
    location: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.date && formData.time && formData.location) {
      onSubmit(formData);
    }
  };

  const handleChange = (field: keyof BirthDetails) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  return (
    <Card className="w-full max-w-md mx-auto bg-card/80 backdrop-blur-md border-cosmic-purple/30 shadow-card">
      <CardHeader className="text-center space-y-4">
        <div className="w-16 h-16 mx-auto bg-gradient-cosmic rounded-full flex items-center justify-center animate-glow">
          <div className="w-8 h-8 bg-cosmic-gold rounded-full animate-twinkle"></div>
        </div>
        <CardTitle className="text-2xl bg-gradient-gold bg-clip-text text-transparent">
          Birth Details
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          Provide your birth information for a personalized astrology reading
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="flex items-center gap-2 text-cosmic-gold">
              <UserIcon className="w-4 h-4" />
              Full Name
            </Label>
            <Input
              id="name"
              value={formData.name}
              onChange={handleChange("name")}
              placeholder="Enter your full name"
              className="bg-cosmic-card border-cosmic-purple/30 focus:border-cosmic-purple focus:ring-cosmic-purple/30"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="date" className="flex items-center gap-2 text-cosmic-gold">
              <CalendarIcon className="w-4 h-4" />
              Birth Date
            </Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={handleChange("date")}
              className="bg-cosmic-card border-cosmic-purple/30 focus:border-cosmic-purple focus:ring-cosmic-purple/30"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="time" className="flex items-center gap-2 text-cosmic-gold">
              <ClockIcon className="w-4 h-4" />
              Birth Time
            </Label>
            <Input
              id="time"
              type="time"
              value={formData.time}
              onChange={handleChange("time")}
              className="bg-cosmic-card border-cosmic-purple/30 focus:border-cosmic-purple focus:ring-cosmic-purple/30"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="location" className="flex items-center gap-2 text-cosmic-gold">
              <MapPinIcon className="w-4 h-4" />
              Birth Location
            </Label>
            <Input
              id="location"
              value={formData.location}
              onChange={handleChange("location")}
              placeholder="City, Country"
              className="bg-cosmic-card border-cosmic-purple/30 focus:border-cosmic-purple focus:ring-cosmic-purple/30"
              required
            />
          </div>

          <Button 
            type="submit" 
            className="w-full bg-gradient-cosmic hover:scale-105 transition-transform duration-200 shadow-cosmic"
          >
            Generate Reading
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default BirthDetailsForm;