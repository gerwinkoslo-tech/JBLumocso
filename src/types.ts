export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  impact: string;
  demoUrl?: string;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  details: string[];
}

export interface Education {
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
}

export interface Certification {
  title: string;
  provider: string;
  completedDate: string;
  verificationCode: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  bulletPoints: string[];
  iconName: string;
}
