import { CalendarDays, Loader2 } from "lucide-react";
import { PlanCard } from "./PlanCard";
import type { PlanWithRsvps } from "@/lib/plans";

interface PlansListProps {
  plans: PlanWithRsvps[];
  loading: boolean;
  onDeletePlan: (id: string) => void;
  onRsvp: (planId: string, status: "in" | "out" | "maybe") => void;
}

export const PlansList = ({ plans, loading, onDeletePlan, onRsvp }: PlansListProps) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (plans.length === 0) {
    return (
      <div className="text-center py-16 animate-fade-in">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted/50 mb-4">
          <CalendarDays className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground mb-2">No plans yet</h3>
        <p className="text-muted-foreground">
          Create your first plan to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
        <CalendarDays className="h-5 w-5 text-primary" />
        Upcoming Plans
        <span className="ml-2 text-sm font-normal text-muted-foreground">
          ({plans.length} {plans.length === 1 ? "plan" : "plans"})
        </span>
      </h2>
      <div className="space-y-3">
        {plans.map((plan) => (
          <PlanCard 
            key={plan.id} 
            plan={plan} 
            onDelete={onDeletePlan}
            onRsvp={onRsvp}
          />
        ))}
      </div>
    </div>
  );
};
