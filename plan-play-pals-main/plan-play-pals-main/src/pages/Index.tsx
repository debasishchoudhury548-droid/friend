import { useEffect, useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { CreatePlanForm } from "@/components/CreatePlanForm";
import { PlansList } from "@/components/PlansList";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { useAuth } from "@/contexts/AuthContext";
import { fetchPlans, deletePlan, upsertRsvp, PlanWithRsvps } from "@/lib/plans";
import { toast } from "@/hooks/use-toast";

const Index = () => {
  const [plans, setPlans] = useState<PlanWithRsvps[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const loadPlans = useCallback(async () => {
    try {
      const data = await fetchPlans();
      setPlans(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load plans",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      loadPlans();
    }
  }, [user, loadPlans]);

  const handleDeletePlan = async (id: string) => {
    try {
      await deletePlan(id);
      setPlans((prev) => prev.filter((plan) => plan.id !== id));
      toast({
        title: "Plan deleted",
        description: "The plan has been removed",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete plan",
        variant: "destructive",
      });
    }
  };

  const handleRsvp = async (planId: string, status: "in" | "out" | "maybe") => {
    if (!user) return;

    try {
      await upsertRsvp(planId, user.id, status);
      await loadPlans();
      
      const statusText = status === "in" ? "You're in! 🎉" : status === "out" ? "Marked as out" : "Marked as maybe";
      toast({
        title: statusText,
        description: "Your response has been saved",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update your response",
        variant: "destructive",
      });
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <AnimatedBackground />
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      <div className="container max-w-4xl mx-auto px-4 py-8 relative z-10">
        <Header />
        
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] mt-8">
          <div>
            <CreatePlanForm onPlanCreated={loadPlans} />
          </div>
          <div>
            <PlansList 
              plans={plans} 
              loading={loading}
              onDeletePlan={handleDeletePlan}
              onRsvp={handleRsvp}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
