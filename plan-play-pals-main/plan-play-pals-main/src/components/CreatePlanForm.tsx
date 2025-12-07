import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon, Clock, Gamepad2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { gameEmojis, gameLabels, GameType } from "./GameIcon";
import { toast } from "@/hooks/use-toast";
import { createPlan } from "@/lib/plans";
import { useAuth } from "@/contexts/AuthContext";

interface CreatePlanFormProps {
  onPlanCreated: () => void;
}

const timeSlots = [
  "06:00 AM", "07:00 AM", "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM",
  "06:00 PM", "07:00 PM", "08:00 PM", "09:00 PM",
];

export const CreatePlanForm = ({ onPlanCreated }: CreatePlanFormProps) => {
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState<string>("");
  const [game, setGame] = useState<GameType | "">("");
  const [customGame, setCustomGame] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!date || !time || !game || !user) {
      toast({
        title: "Missing fields",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    if (game === "other" && !customGame.trim()) {
      toast({
        title: "Game name required",
        description: "Please enter the game name",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await createPlan({
        user_id: user.id,
        date: format(date, "yyyy-MM-dd"),
        time,
        game,
        custom_game: game === "other" ? customGame : null,
      });

      // Reset form
      setDate(undefined);
      setTime("");
      setGame("");
      setCustomGame("");

      toast({
        title: "Plan created! 🎉",
        description: "Your game has been scheduled",
      });

      onPlanCreated();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create plan. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="shadow-card border-border/50 bg-card/80 backdrop-blur-sm animate-fade-in">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-xl">
          <span className="gradient-accent p-2 rounded-lg">
            <Gamepad2 className="h-5 w-5 text-accent-foreground" />
          </span>
          Create a Plan
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Date Picker */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Select Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full h-11 justify-start text-left font-normal",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                  disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                  className="pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Time Picker */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Select Time</Label>
            <Select value={time} onValueChange={setTime}>
              <SelectTrigger className="h-11">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <SelectValue placeholder="Pick a time" />
                </div>
              </SelectTrigger>
              <SelectContent>
                {timeSlots.map((slot) => (
                  <SelectItem key={slot} value={slot}>
                    {slot}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Game Selection */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Select Game</Label>
            <Select value={game} onValueChange={(value) => setGame(value as GameType)}>
              <SelectTrigger className="h-11">
                <SelectValue placeholder="Choose a game" />
              </SelectTrigger>
              <SelectContent>
                {(Object.keys(gameLabels) as GameType[]).map((gameType) => (
                  <SelectItem key={gameType} value={gameType}>
                    <div className="flex items-center gap-2">
                      <span>{gameEmojis[gameType]}</span>
                      <span>{gameLabels[gameType]}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Custom Game Input */}
          {game === "other" && (
            <div className="space-y-2 animate-fade-in">
              <Label htmlFor="customGame" className="text-sm font-medium">Game Name</Label>
              <Input
                id="customGame"
                placeholder="Enter game name"
                value={customGame}
                onChange={(e) => setCustomGame(e.target.value)}
                className="h-11"
              />
            </div>
          )}

          <Button 
            type="submit" 
            variant="sport" 
            size="lg" 
            className="w-full mt-6"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Creating..." : "Create Plan"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
