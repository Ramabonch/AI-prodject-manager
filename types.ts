
export interface Integration {
  name: string;
  description: string;
}

export interface TechStackItem {
  category: string;
  technologies: string[];
}

export interface ProjectPlan {
  projectName: string;
  summary: string;
  coreProblem: string;
  keyFeatures: string[];
  integrations: Integration[];
  techStack: TechStackItem[];
  technicalPrompt: string;
}
