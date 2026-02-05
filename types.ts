export enum QuestionType {
  READING = 'READING',
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  TRUE_FALSE = 'TRUE_FALSE',
  INPUT = 'INPUT',
  MATCHING = 'MATCHING',
  FILL_BLANK = 'FILL_BLANK'
}

export interface Challenge {
  id: string;
  type: QuestionType;
  
  // English Content
  title?: string;
  text?: string;
  question?: string;
  options?: string[];
  correctAnswer?: string | number;
  explanation?: string;
  
  // Urdu Content
  titleUr?: string;
  textUr?: string;
  questionUr?: string;
  optionsUr?: string[];
  explanationUr?: string;

  // For Matching
  pairs?: { 
    id: string; 
    left: string; 
    right: string; 
    leftUr?: string; 
    rightUr?: string; 
  }[];

  conceptTag: string;
}

export interface Lesson {
  id: string;
  title: string;
  titleUr?: string;
  description: string;
  descriptionUr?: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert' | 'Mastery';
  xpReward: number;
  order: number;
  challenges: Challenge[];
}

export interface Unit {
  id: string;
  title: string;
  titleUr?: string;
  description: string;
  descriptionUr?: string;
  category: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert' | 'Mastery';
  categoryUr?: string;
  lessons: Lesson[];
}

export interface UserProgress {
  id: string;        // Unique identifier (email or generated)
  email: string;     // Login ID
  username: string;  // Display Name
  password?: string; // For mock auth
  isGoogle?: boolean;
  
  totalXp: number;
  streakDays: number;
  completedLessonIds: string[];
  lastActiveDate: string;
  currentLeague: string;
}

export interface VocabTerm {
  id: string;
  term: string;
  termUr: string;
  definition: string;
  definitionUr: string;
  category: string;
}

export interface NewsItem {
  id: string;
  title: string;
  titleUr?: string;
  summary: string;
  summaryUr?: string;
  date: string;
  source: string;
  url?: string;
}