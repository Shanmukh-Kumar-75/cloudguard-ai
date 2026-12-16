export interface TeamMember {
  id: string;
  name: string;
  role: string;
  focus: string;
}

const TEAM_STORAGE_KEY = "cloudguard_ai_team_v1";
const TEAM_EVENT = "cloudguard-team-change";

export const INITIAL_MEMBERS: TeamMember[] = [
  {
    id: "m1",
    name: "Team Member 1 (Click Edit)",
    role: "Cloud Solutions Architect",
    focus: "AWS Rekognition, S3, Lambda & IAM Security",
  },
  {
    id: "m2",
    name: "Team Member 2 (Click Edit)",
    role: "Full-Stack Engineer",
    focus: "Next.js App Router, API Routes & Policy Engine",
  },
  {
    id: "m3",
    name: "Team Member 3 (Click Edit)",
    role: "UI/UX & Frontend Developer",
    focus: "Enterprise Design System, Dashboard & Visualizations",
  },
  {
    id: "m4",
    name: "Team Member 4 (Click Edit)",
    role: "QA & Documentation Lead",
    focus: "Testing, Validation, Technical Report & Presentation",
  },
];

let cachedTeamRaw: string | null | undefined = undefined;
let cachedTeamParsed: TeamMember[] = INITIAL_MEMBERS;

export function getTeamSnapshot(): TeamMember[] {
  if (typeof window === "undefined") return INITIAL_MEMBERS;
  try {
    const raw = window.localStorage.getItem(TEAM_STORAGE_KEY);
    if (raw === cachedTeamRaw) return cachedTeamParsed;
    cachedTeamRaw = raw;
    if (!raw) {
      cachedTeamParsed = INITIAL_MEMBERS;
      return cachedTeamParsed;
    }
    const parsed = JSON.parse(raw);
    cachedTeamParsed =
      Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_MEMBERS;
    return cachedTeamParsed;
  } catch {
    return INITIAL_MEMBERS;
  }
}

export function getServerTeamSnapshot(): TeamMember[] {
  return INITIAL_MEMBERS;
}

export function subscribeTeam(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(TEAM_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(TEAM_EVENT, handler);
  };
}

export function saveTeamMembers(next: TeamMember[]): void {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(TEAM_STORAGE_KEY, serialized);
    cachedTeamRaw = serialized;
    cachedTeamParsed = next;
    window.dispatchEvent(new Event(TEAM_EVENT));
  } catch {
    // Ignore storage write errors
  }
}

export function resetTeamMembers(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(TEAM_STORAGE_KEY);
  cachedTeamRaw = null;
  cachedTeamParsed = INITIAL_MEMBERS;
  window.dispatchEvent(new Event(TEAM_EVENT));
}
