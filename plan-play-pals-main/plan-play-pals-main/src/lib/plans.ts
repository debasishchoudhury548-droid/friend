import { supabase } from "@/integrations/supabase/client";
import type { Tables, TablesInsert } from "@/integrations/supabase/types";

export type Plan = Tables<"plans">;
export type PlanInsert = TablesInsert<"plans">;
export type Rsvp = Tables<"rsvps">;

export type PlanWithRsvps = Plan & {
  rsvps: Rsvp[];
};

export const fetchPlans = async (): Promise<PlanWithRsvps[]> => {
  const { data: plans, error: plansError } = await supabase
    .from("plans")
    .select("*")
    .order("date", { ascending: true });

  if (plansError) throw plansError;

  const { data: rsvps, error: rsvpsError } = await supabase
    .from("rsvps")
    .select("*");

  if (rsvpsError) throw rsvpsError;

  return (plans || []).map((plan) => ({
    ...plan,
    rsvps: (rsvps || []).filter((rsvp) => rsvp.plan_id === plan.id),
  }));
};

export const createPlan = async (plan: PlanInsert): Promise<Plan> => {
  const { data, error } = await supabase
    .from("plans")
    .insert(plan)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deletePlan = async (planId: string): Promise<void> => {
  const { error } = await supabase.from("plans").delete().eq("id", planId);
  if (error) throw error;
};

export const upsertRsvp = async (
  planId: string,
  userId: string,
  status: "in" | "out" | "maybe"
): Promise<Rsvp> => {
  const { data, error } = await supabase
    .from("rsvps")
    .upsert(
      { plan_id: planId, user_id: userId, status },
      { onConflict: "plan_id,user_id" }
    )
    .select()
    .single();

  if (error) throw error;
  return data;
};
