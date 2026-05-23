export interface Slide {
  id: number;
  image: string;
  subtitle: string;
  heading: string;
  description: string;
}

export interface Service {
  id: string;
  title: string;
  iconName: string;
  description: string;
  image: string;
}

export interface PortfolioItem {
  id: number;
  title: string;
  category: string; // 'Minimalis' | 'Tropis' | 'Vertical Garden' | 'Kolam Hias' | 'Hardscape'
  image: string;
  description: string;
  dimensions?: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  location: string;
  text: string;
  stars: number;
  avatar: string;
}

export interface WorkflowStep {
  id: number;
  title: string;
  description: string;
  iconName: string;
}

export interface USPItem {
  id: number;
  title: string;
  description: string;
  iconName: string;
}
