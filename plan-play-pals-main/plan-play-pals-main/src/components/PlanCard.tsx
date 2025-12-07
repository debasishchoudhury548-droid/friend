import { format, parseISO } from "date-fns";
import { Calendar, Clock, User, Trash2, Check, X, HelpCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GameIcon, getGameLabel } from "./GameIcon";
import { useAuth } from "@/contexts/AuthContext";
import type { PlanWithRsvps } from "@/lib/plans";

interface PlanCardProps {
  plan: PlanWithRsvps;
  onDelete: (id: string) => void;
  onRsvp: (planId: string, status: "in" | "out" | "maybe") => void;
}

export const PlanCard = ({ plan, onDelete, onRsvp }: PlanCardProps) => {
  const { user } = useAuth();
  
  const userRsvp = plan.rsvps.find((r) => r.user_id === user?.id);
  const inCount = plan.rsvps.filter((r) => r.status === "in").length;
  const outCount = plan.rsvps.filter((r) => r.status === "out").length;
  const maybeCount = plan.rsvps.filter((r) => r.status === "maybe").length;

  const isOwner = user?.id === plan.user_id;

  return (
    <Card className="shadow-card border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-hover transition-all duration-300 group animate-scale-in overflow-hidden">
      <CardContent className="p-0">
        <div className="flex flex-col sm:flex-row">
          {/* Game Icon Section */}
          <div className="gradient-accent p-4 sm:p-6 flex items-center justify-center sm:min-w-[80px]">
            <GameIcon game={plan.game} className="text-3xl sm:text-4xl" />
          </div>
          
          {/* Content Section */}
          <div className="flex-1 p-4">
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-semibold text-lg text-foreground">
                {getGameLabel(plan.game, plan.custom_game)}
              </h3>
              {isOwner && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onDelete(plan.id)}
                  className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
            
            <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mb-4">
              <div className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                <span>{format(parseISO(plan.date), "EEE, MMM d")}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                <span>{plan.time}</span>
              </div>
            </div>

            {/* RSVP Stats */}
            <div className="flex items-center gap-4 text-sm mb-4">
              <div className="flex items-center gap-1.5 text-green-400">
                <Check className="h-4 w-4" />
                <span>{inCount} In</span>
              </div>
              <div className="flex items-center gap-1.5 text-red-400">
                <X className="h-4 w-4" />
                <span>{outCount} Out</span>
              </div>
              <div className="flex items-center gap-1.5 text-yellow-400">
                <HelpCircle className="h-4 w-4" />
                <span>{maybeCount} Maybe</span>
              </div>
            </div>

            {/* RSVP Buttons */}
            <div className="flex gap-2">
              <Button
                size="sm"
                variant={userRsvp?.status === "in" ? "default" : "outline"}
                onClick={() => onRsvp(plan.id, "in")}
                className={userRsvp?.status === "in" ? "bg-green-600 hover:bg-green-700 text-white" : ""}
              >
                <Check className="h-4 w-4 mr-1" />
                I'm In
              </Button>
              <Button
                size="sm"
                variant={userRsvp?.status === "out" ? "default" : "outline"}
                onClick={() => onRsvp(plan.id, "out")}
                className={userRsvp?.status === "out" ? "bg-red-600 hover:bg-red-700 text-white" : ""}
              >
                <X className="h-4 w-4 mr-1" />
                Out
              </Button>
              <Button
                size="sm"
                variant={userRsvp?.status === "maybe" ? "default" : "outline"}
                onClick={() => onRsvp(plan.id, "maybe")}
                className={userRsvp?.status === "maybe" ? "bg-yellow-600 hover:bg-yellow-700 text-white" : ""}
              >
                <HelpCircle className="h-4 w-4 mr-1" />
                Maybe
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
