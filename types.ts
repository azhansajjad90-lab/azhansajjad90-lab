
export interface Course {
  id: string;
  title: string;
  category: string;
  description: string;
  price: number;
  icon: string;
  duration: string;
  modules: string[];
}

export interface User {
  name: string;
  email: string;
}

export interface Enrollment {
  courseId: string;
  status: 'purchased' | 'completed';
  purchasedAt: string;
}

export interface SearchResult {
  specialty: string;
  recommendation: string;
  suggestedAction: string;
}

// Added missing Hospital interface required by Dashboard
export interface Hospital {
  id: string;
  name: string;
  address: string;
  specialties: string[];
  rating: number;
}

// Added missing Doctor interface required by Dashboard
export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  hospitalId: string;
}
