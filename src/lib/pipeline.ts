/** The deploy log shown in the hero and in the OG image. */
export const pipelineCommand = "deploy ericpierpont.com";

export type PipelineStep = {
  stage: string;
  text: string;
  status: string;
};

export const pipelineSteps: PipelineStep[] = [
  { stage: "install", text: "dependencies: php, python, sql, node, typescript, react", status: "ok" },
  { stage: "build", text: "20 years of production code", status: "ok" },
  { stage: "test", text: "15+ site migrations, weekly newsroom deploys", status: "ok" },
  { stage: "deploy", text: "portland, maine → remote", status: "✓ live" },
];

/** sessionStorage key: set once the intro has auto-played this session. */
export const INTRO_SESSION_KEY = "ep:deployed";
