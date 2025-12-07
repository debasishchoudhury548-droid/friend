import { cn } from "@/lib/utils";

export type GameType = 'cricket' | 'badminton' | 'football' | 'cycling' | 'other';

interface GameIconProps {
  game: string;
  className?: string;
}

export const gameEmojis: Record<GameType, string> = {
  cricket: "🏏",
  badminton: "🏸",
  football: "⚽",
  cycling: "🚴",
  other: "🎮",
};

export const gameLabels: Record<GameType, string> = {
  cricket: "Cricket",
  badminton: "Badminton",
  football: "Football",
  cycling: "Cycling",
  other: "Other",
};

export const GameIcon = ({ game, className }: GameIconProps) => {
  const emoji = gameEmojis[game as GameType] || "🎮";
  const label = gameLabels[game as GameType] || game;
  
  return (
    <span className={cn("text-2xl", className)} role="img" aria-label={label}>
      {emoji}
    </span>
  );
};

export const getGameLabel = (game: string, customGame?: string | null): string => {
  if (game === "other" && customGame) {
    return customGame;
  }
  return gameLabels[game as GameType] || game;
};
