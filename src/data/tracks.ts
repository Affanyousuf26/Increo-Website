export interface FocusTrack {
  index: string;
  code: string;
  label: string;
  name: string;
  points: readonly string[];
}

/** Company focus tracks shown in the About section; each is styled like a Resilience Stack layer and expands on hover or keyboard focus. */
export const focusTracks: FocusTrack[] = [
  {
    index: "01",
    code: "UAS",
    label: "Drones That Work Today",
    name: "Unmanned Systems",
    points: ["FPV Kamikaze: KIBA", "AI Enabled ISR: SCOUT", "Heavy Logistics: BRAWN"],
  },
  {
    index: "02",
    code: "SWARM",
    label: "Swarm Software That Coordinates Them",
    name: "Swarm Autonomy",
    points: ["OMNI Coordination Software", "Decentralized Architecture", "Redundant Leader Allocation"],
  },
  {
    index: "03",
    code: "CORE",
    label: "Core Subsystems",
    name: "Sovereign Subsystems",
    points: ["Our Own Flight Controller", "Secure Communication", "Resilient Navigation"],
  },
];
