
export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  logoUrl?: string; // New field for Project Logo
  // Basic Page Fields
  role: string;
  year: string;
  company: string;
  tools: string[];
  challenge: string;
  solution: string;
  results: string[];
  // Advanced Case Study Fields (Optional)
  details?: {
    background?: string;
    userResearch?: string;
    problem?: string[]; // Changed to array for specific quote blocks
    hypothesis?: string;
    hypothesisImages?: string[]; // New: Images for Hypothesis section
    goals?: string[];
    principles?: string;
    designProcess?: { 
      step: string; 
      title: string; 
      description: string; 
      imageUrl?: string; // New: Image for process diagrams/flows
    }[]; 
    output?: string;
    features?: { 
      title: string; 
      description: string; 
      imageUrl?: string; 
      images?: string[]; // New: Support for multiple images in one feature block
      subFeatures?: { // New: Support for nested rows (paragraphs) within a feature
        title: string;
        subtitle?: string; // New: Subtitle for the nested row
        images: string[];
      }[];
    }[]; // New field for Main Features
    iterations?: { 
      title: string; 
      description: string; 
      before?: string; 
      after?: string;
      beforeImage?: string; // New: Image for Before state
      afterImage?: string;  // New: Image for After state
    }[]; 
    projectResults?: string[]; 
    reflection?: string;
  };
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string;
  logoUrl?: string;
}

export interface Skill {
  category: string;
  items: string[];
}