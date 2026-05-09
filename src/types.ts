export type Screen =
  | 'onboarding'
  | 'login-otp'
  | 'consent'
  | 'factory-binding'
  | 'onboarding-slides'
  | 'shift-start'
  | 'dashboard' 
  | 'task-list' 
  | 'task-detail' 
  | 'history' 
  | 'profile' 
  | 'rating-detail' 
  | 'training'
  | 'qualification-path'
  | 'digital-id'
  | 'course-card'
  | 'lesson-text'
  | 'lesson-video'
  | 'quiz-question'
  | 'course-result'
  | 'personality-invite'
  | 'personality-question'
  | 'personality-result'
  | 'gamification'
  | 'coins-balance'
  | 'rewards-shop'
  | 'more'
  // Worker — Shifts (extra)
  | 'dashboard-no-shift'
  | 'active-shift'
  | 'pay-slip'
  | 'late-modal'
  | 'notifications'
  // Worker — Tasks (extra)
  | 'task-history'
  // Worker — Rating (extra)
  | 'rating-category'
  | 'rating-history'
  // Worker — Gamification (extra)
  | 'exchange-confirm'
  // Worker — Profile (extra)
  | 'profile-settings'
  // Worker — Training (extra)
  | 'practical-task'
  | 'my-certificates'
  // Worker — Communications
  | 'chat-list'
  | 'chat-dialog'
  | 'news-feed'
  | 'news-article'
  // Worker — Documents
  | 'doc-list'
  | 'doc-view'
  | 'safety-cert'
  // Worker — Shifts (QR)
  | 'qr-scanner'
  | 'manager-dashboard'
  | 'manager-team'
  | 'manager-schedule'
  | 'manager-equipment'
  | 'manager-replacement'
  | 'manager-formation'
  | 'manager-practical'
  | 'manager-worker-profile'
  | 'manager-broadcast'
  | 'manager-forecast'
  | 'manager-ai'
  | 'manager-goals'
  | 'hr-dashboard'
  | 'hr-analytics'
  | 'hr-employees'
  | 'hr-employee-profile'
  | 'hr-timesheet'
  | 'hr-labour-report'
  | 'hr-requests'
  | 'hr-broadcast'
  | 'hr-training'
  | 'hr-course-builder'
  | 'hr-course-ai'
  | 'hr-settings-scaud'
  | 'hr-settings-company'
  | 'hr-settings-notifications'
  | 'hr-disease-forecast'
  | 'hr-burnout-forecast'
  | 'hr-documents'
  | 'hr-initiatives'
  | 'hr-gamification-settings'
  | 'hr-onboarding'
  // HR — P2 (новые)
  | 'hr-audit'
  | 'hr-assign-course'
  // Worker — Training P2
  | 'course-marketplace'
  // Worker — Communications P2
  | 'faq'
  // Worker — System (SYS)
  | 'offline'
  // Worker — Adaptation (AD)
  | 'adaptation-plan'
  | 'adaptation-task'
  | 'team-intro'
  // Worker — Initiatives (IN)
  | 'initiative-submit'
  | 'my-initiatives'
  // Worker — Gamification Game (G-05..G-08)
  | 'factory-game'
  | 'machine-unlock'
  | 'factory-ranking'
  | 'workshop-goal'
  // Worker — Clubs (CL-01..04)
  | 'club-list'
  | 'club-page'
  | 'club-create'
  | 'club-post'
  // Worker — SYS-05
  | 'worker-forecast'
  // HR — P3
  | 'hr-daas'
  | 'hr-club-management';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'done' | 'in-progress' | 'queued';
  time: string;
  priority: 'high' | 'medium' | 'low';
  location?: string;
  masterComment?: string;
}

export interface Shift {
  date: string;
  day: string;
  type: string;
  time: string;
  status: 'on-time' | 'late';
}
