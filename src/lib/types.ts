export type UserRole = 'space_owner' | 'supplier';

export type SpaceProfile = {
  id: string;
  user_id: string;
  role: UserRole;
  display_name: string;
  space_type: string | null;
  area_m2: number | null;
  styles: string[];
  services_needed: string[];
  description: string | null;
  budget_range: string | null;
  verification_status: 'none' | 'pending' | 'verified';
};

export type Project = {
  id: string;
  owner_id: string;
  title: string;
  phase: string;
  target_budget: string | null;
  floor_plan_url: string | null;
};
