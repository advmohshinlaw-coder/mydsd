
export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  createdAt: number;
  totalStudyTime: number; // in minutes
  streak: number;
  dailyGoal: number; // in minutes
  role?: 'admin' | 'user';
  lastChallengeAlertDate?: string; // YYYY-MM-DD
  lastBJSAlertDate?: string; // YYYY-MM-DD
  lastGoalAlertTime?: number; // timestamp
}

export interface StudySession {
  id?: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  subject: string;
  category: string;
  topic: string;
  studyType: 'Reading' | 'Video Class' | 'Practice' | 'Revision' | 'Group Study' | 'Other';
  duration: number; // in minutes
  note: string;
  challengeId?: string;
}

export type Theme = 'light' | 'dark';

export interface DailyStats {
  date: string;
  totalDuration: number;
  sessions: number;
}

export interface ChallengeTopic {
  name: string;
  completed: boolean;
}

export interface Challenge {
  id?: string;
  name: string;
  subject: string;
  category: string;
  startDate: string;
  endDate: string;
  topics: ChallengeTopic[];
  createdAt: number;
  status: 'active' | 'completed' | 'failed';
  progress: number; // percentage
}

export interface Notification {
  id?: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  createdAt: number;
  read: boolean;
  link?: string;
}
