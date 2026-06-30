export interface Skill {
  id: number;
  name: string;
  level: number;
}

export interface CursusUser {
  id: number;
  begin_at: string;
  end_at: string | null; // null if still in cursus
  grade: string | null; // rank (Transcender etc.)
  level: number;
  skills: Skill[];
  cursus_id: number;
  has_coalition: boolean;
  blackholed_at: string | null;
  cursus: {
    id: number;
    name: string;
    slug: string;
    kind: string;
  };
}

export interface ProjectUser {
  id: number;
  occurrence: number;
  final_mark: number | null;
  status: string; // "in_progress" | "finished" | "searching_a_group" | "creating_a_group" | "waiting_for_correction" | "parent_project";
  "validated?": boolean | null;
  marked: boolean;
  project: {
    id: number;
    name: string;
    slug: string;
    parent_id: number | null;
  };
  cursus_ids: number[];
}

export interface User {
  id: number;
  login: string;
  email: string;
  first_name: string;
  last_name: string;
  usual_full_name: string;
  usual_first_name: string | null;
  phone: string | null;
  displayname: string;
  kind: string;
  image: {
    link: string | null;
    versions: {
      large: string;
      medium: string;
      small: string;
      micro: string;
    } | null;
  };
  "staff?": boolean;
  correction_point: number;
  pool_month: string | null;
  pool_year: number | null;
  location: string | null;
  wallet: number;
  "active?": boolean;
  cursus_users: CursusUser[];
  projects_users: ProjectUser[];
  campus: {
    id: number;
    name: string;
    city: string | null;
    country: string | null;
  }[];
}
