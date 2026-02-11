
import { Course } from './types';

export const COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Adult Safeguarding',
    category: 'Safeguarding',
    description: 'Learn to identify and prevent abuse and neglect in adult care settings.',
    price: 45,
    icon: '🛡️',
    duration: '2 hours',
    modules: ['Introduction to Safeguarding', 'Types of Abuse', 'Reporting Procedures']
  },
  {
    id: 'c2',
    title: 'Moving and Handling',
    category: 'Safety',
    description: 'Practical techniques for safe patient handling and lifting to prevent injury.',
    price: 45,
    icon: '♿',
    duration: '3 hours',
    modules: ['Legislation', 'Risk Assessment', 'Practical Techniques']
  },
  {
    id: 'c3',
    title: 'End-of-Life Care',
    category: 'Clinical',
    description: 'Compassionate care strategies for patients and families in palliative stages.',
    price: 45,
    icon: '🕊️',
    duration: '4 hours',
    modules: ['Holistic Assessment', 'Symptom Management', 'Bereavement Support']
  },
  {
    id: 'c4',
    title: 'Dementia Awareness',
    category: 'Clinical',
    description: 'Understand the different types of dementia and person-centered care approaches.',
    price: 45,
    icon: '🧠',
    duration: '2.5 hours',
    modules: ['Defining Dementia', 'Communication', 'Behavioral Changes']
  },
  {
    id: 'c5',
    title: 'Infection Prevention and Control',
    category: 'Clinical',
    description: 'Essential protocols for hygiene and cross-contamination prevention.',
    price: 45,
    icon: '🧼',
    duration: '2 hours',
    modules: ['Hand Hygiene', 'PPE usage', 'Waste Management']
  },
  {
    id: 'c6',
    title: 'Medication Administration',
    category: 'Clinical',
    description: 'Safe management and recording of medications in care environments.',
    price: 45,
    icon: '💊',
    duration: '3 hours',
    modules: ['The 6 Rights', 'Storage Requirements', 'Error Reporting']
  },
  {
    id: 'c7',
    title: 'Mental Health Awareness',
    category: 'Wellness',
    description: 'Overview of common mental health conditions and supportive care.',
    price: 45,
    icon: '🧘',
    duration: '2 hours',
    modules: ['Signs and Symptoms', 'Support Networks', 'Self-Care']
  },
  {
    id: 'c8',
    title: 'Information Handling',
    category: 'Compliance',
    description: 'GDPR and confidentiality requirements for healthcare professionals.',
    price: 45,
    icon: '📂',
    duration: '1.5 hours',
    modules: ['Data Protection', 'Confidentiality', 'Record Keeping']
  },
  {
    id: 'c9',
    title: 'Child Protection',
    category: 'Safeguarding',
    description: 'Critical knowledge for identifying risks to children and young people.',
    price: 45,
    icon: '👶',
    duration: '3 hours',
    modules: ['Legislation', 'Recognizing Neglect', 'Professional Duties']
  }
];
