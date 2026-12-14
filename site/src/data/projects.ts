// Project cards on the home page. Titles and hooks come from the vault draft
// "Project Write-ups (draft)"; the full write-ups become project pages once Josh edits them.
export interface Project {
  key: string;      // picks the animation in lib/viz.ts
  title: string;
  hook: string;
  stack: string;
  href?: string;
  wide?: boolean;
  full?: boolean;
}

export const PROJECTS: Project[] = [
  {
    key: 'hearth', wide: true,
    title: 'Hearth',
    hook: "A personal AI agent that remembers. Its memory lives in my own notes, and it only does what I've allowed.",
    stack: 'Python · Claude Code · MCP · SQLite · Ollama',
  },
  {
    key: 'lattice', wide: true,
    title: 'Lattice-1553 Gateway',
    hook: 'Live tracks from simulated MIL-STD-1553 aircraft buses into the Anduril Lattice world model.',
    stack: 'C++17 · gRPC · Lattice SDK',
  },
  {
    key: 'flight',
    title: 'AI Flight Planner',
    hook: 'Gathers the weather and airport data for a flight and gives a preliminary go/no-go.',
    stack: 'React · Python · FastAPI · SQLite · Docker · LLM agent',
    href: 'https://github.com/joshjab/AIFlightPlanner',
  },
  {
    key: 'pidar',
    title: 'PiDAR',
    hook: '3D room mapping from a cheap 2D lidar on a stepper motor and a Raspberry Pi.',
    stack: 'ROS 2 · Cartographer · Raspberry Pi · Python · 3D printing',
    href: 'https://github.com/joshjab/PiDAR',
  },
  {
    key: 'led',
    title: 'VFR Airport LED Map',
    hook: 'A sectional chart with a light at every airport showing live flight conditions.',
    stack: 'Raspberry Pi · Python · WS2811 LEDs · aviation weather data',
  },
  {
    key: 'panel', full: true,
    title: 'Home Assistant Wall Panel',
    hook: 'A floorplan wall-tablet dashboard for Home Assistant, plus an AI-agent skill that builds one for any house.',
    stack: 'Home Assistant · Python · YAML · ha-floorplan · Claude Code skills',
    href: 'https://github.com/joshjab/ha-wall-panel',
  },
];
