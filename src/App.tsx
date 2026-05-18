import { AppProvider, useApp } from './contexts/AppContext';
import type { VerifyOtpResponse } from './api/auth';

// Worker — Auth
import Onboarding from './screens/worker/auth/Onboarding';
import LoginOTP from './screens/worker/auth/LoginOTP';
import Consent from './screens/worker/auth/Consent';
import FactoryBinding from './screens/worker/auth/FactoryBinding';
import OnboardingSlides from './screens/worker/auth/OnboardingSlides';
import ShiftStart from './screens/worker/auth/ShiftStart';

// Worker — Shifts
import Dashboard from './screens/worker/shifts/Dashboard';
import DashboardNoShift from './screens/worker/shifts/DashboardNoShift';
import ActiveShift from './screens/worker/shifts/ActiveShift';
import PaySlip from './screens/worker/shifts/PaySlip';
import LateModal from './screens/worker/shifts/LateModal';
import Notifications from './screens/worker/shifts/Notifications';
import History from './screens/worker/shifts/History';

// Worker — Tasks
import TaskList from './screens/worker/tasks/TaskList';
import TaskDetail from './screens/worker/tasks/TaskDetail';
import TaskHistory from './screens/worker/tasks/TaskHistory';

// Worker — Training
import Training from './screens/worker/training/Training';
import CourseCard from './screens/worker/training/CourseCard';
import LessonText from './screens/worker/training/LessonText';
import LessonVideo from './screens/worker/training/LessonVideo';
import QuizQuestion from './screens/worker/training/QuizQuestion';
import CourseResult from './screens/worker/training/CourseResult';
import PracticalTask from './screens/worker/training/PracticalTask';
import MyCertificates from './screens/worker/training/MyCertificates';

// Worker — Gamification
import Gamification from './screens/worker/gamification/Gamification';
import CoinsBalance from './screens/worker/gamification/CoinsBalance';
import RewardsShop from './screens/worker/gamification/RewardsShop';
import ExchangeConfirm from './screens/worker/gamification/ExchangeConfirm';
import FactoryGame from './screens/worker/gamification/FactoryGame';
import MachineUnlock from './screens/worker/gamification/MachineUnlock';
import FactoryRanking from './screens/worker/gamification/FactoryRanking';
import WorkshopGoal from './screens/worker/gamification/WorkshopGoal';

// Worker — Profile
import Profile from './screens/worker/profile/Profile';
import DigitalID from './screens/worker/profile/DigitalID';
import QualificationPath from './screens/worker/profile/QualificationPath';
import PersonalityInvite from './screens/worker/profile/PersonalityInvite';
import PersonalityQuestion from './screens/worker/profile/PersonalityQuestion';
import PersonalityResult from './screens/worker/profile/PersonalityResult';
import ProfileSettings from './screens/worker/profile/ProfileSettings';

// Worker — Rating
import RatingDetail from './screens/worker/rating/RatingDetail';
import RatingCategory from './screens/worker/rating/RatingCategory';
import RatingHistory from './screens/worker/rating/RatingHistory';

// Worker — Communications
import ChatList from './screens/worker/communications/ChatList';
import ChatDialog from './screens/worker/communications/ChatDialog';
import NewsFeed from './screens/worker/communications/NewsFeed';
import NewsArticle from './screens/worker/communications/NewsArticle';

// Worker — Documents
import DocumentList from './screens/worker/documents/DocumentList';
import DocumentView from './screens/worker/documents/DocumentView';
import SafetyCert from './screens/worker/documents/SafetyCert';

// Worker — Shifts (QR)
import QRScanner from './screens/worker/shifts/QRScanner';

// Worker — More
import More from './screens/worker/More';

// Master
import ManagerDashboard from './screens/master/ManagerDashboard';
import ManagerTeam from './screens/master/ManagerTeam';
import ManagerSchedule from './screens/master/ManagerSchedule';
import ManagerEquipment from './screens/master/ManagerEquipment';
import ManagerReplacement from './screens/master/ManagerReplacement';
import ManagerFormation from './screens/master/ManagerFormation';
import ManagerPractical from './screens/master/ManagerPractical';
import ManagerWorkerProfile from './screens/master/ManagerWorkerProfile';
import ManagerBroadcast from './screens/master/ManagerBroadcast';
import ManagerForecast from './screens/master/ManagerForecast';
import ManagerAI from './screens/master/ManagerAI';
import ManagerGoals from './screens/master/ManagerGoals';

// HR
import HRDashboard from './screens/hr/HRDashboard';
import HRAnalytics from './screens/hr/HRAnalytics';
import HREmployees from './screens/hr/HREmployees';
import HREmployeeProfile from './screens/hr/HREmployeeProfile';
import HRTimesheet from './screens/hr/HRTimesheet';
import HRLabourReport from './screens/hr/HRLabourReport';
import HRRequests from './screens/hr/HRRequests';
import HRBroadcast from './screens/hr/HRBroadcast';
import HRTraining from './screens/hr/HRTraining';
import HRCourseBuilder from './screens/hr/HRCourseBuilder';
import HRCourseAI from './screens/hr/HRCourseAI';
import HRSettingsSCAUD from './screens/hr/HRSettingsSCAUD';
import HRSettingsCompany from './screens/hr/HRSettingsCompany';
import HRSettingsNotifications from './screens/hr/HRSettingsNotifications';
import HRDiseaseForecast from './screens/hr/HRDiseaseForecast';
import HRBurnoutForecast from './screens/hr/HRBurnoutForecast';
import HRDocuments from './screens/hr/HRDocuments';
import HRInitiatives from './screens/hr/HRInitiatives';
import HRGamificationSettings from './screens/hr/HRGamificationSettings';
import HROnboarding from './screens/hr/HROnboarding';
import HRAudit from './screens/hr/HRAudit';
import HRAssignCourse from './screens/hr/HRAssignCourse';

// Worker — Training P2
import CourseMarketplace from './screens/worker/training/CourseMarketplace';

// Worker — Communications P2
import FAQ from './screens/worker/communications/FAQ';

// Worker — System (SYS)
import OfflineScreen from './screens/worker/system/OfflineScreen';

// Worker — Adaptation (AD)
import AdaptationPlan from './screens/worker/adaptation/AdaptationPlan';
import AdaptationTask from './screens/worker/adaptation/AdaptationTask';
import TeamIntro from './screens/worker/adaptation/TeamIntro';

// Worker — Initiatives (IN)
import InitiativeSubmit from './screens/worker/initiatives/InitiativeSubmit';
import MyInitiatives from './screens/worker/initiatives/MyInitiatives';

// Worker — Clubs
import ClubList from './screens/worker/clubs/ClubList';
import ClubPage from './screens/worker/clubs/ClubPage';
import ClubCreate from './screens/worker/clubs/ClubCreate';
import ClubPost from './screens/worker/clubs/ClubPost';

// Worker — SYS-05
import WeatherForecast from './screens/worker/system/WeatherForecast';

// HR — P3
import HRDaaS from './screens/hr/HRDaaS';
import HRClubManagement from './screens/hr/HRClubManagement';

const AppRouter = () => {
  const { screen, navigate, login } = useApp();

  switch (screen) {
    // ── Worker: Auth ──────────────────────────────────────────
    case 'onboarding':
      return <Onboarding onNext={() => navigate('login-otp')} />;
    case 'login-otp':
      // После успешного verify-otp AppContext.login() сам определяет следующий экран
      return <LoginOTP onNext={(response: VerifyOtpResponse) => login(response)} />;
    case 'consent':
      return <Consent onNext={() => navigate('factory-binding')} />;
    case 'factory-binding':
      return <FactoryBinding onNext={() => navigate('onboarding-slides')} />;
    case 'onboarding-slides':
      return <OnboardingSlides onNext={() => navigate('dashboard')} />;
    case 'shift-start':
      return <ShiftStart onNext={() => navigate('dashboard')} />;

    // ── Worker: Main ──────────────────────────────────────────
    case 'dashboard':
      return <Dashboard onNavigate={navigate} />;
    case 'history':
      return <History onBack={() => navigate('dashboard')} onNavigate={navigate} />;
    case 'dashboard-no-shift':
      return <DashboardNoShift onNavigate={navigate} />;
    case 'active-shift':
      return <ActiveShift onBack={() => navigate('dashboard')} onNavigate={navigate} />;
    case 'pay-slip':
      return <PaySlip onBack={() => navigate('dashboard')} onNavigate={navigate} />;
    case 'late-modal':
      return <LateModal onDismiss={navigate} />;
    case 'notifications':
      return <Notifications onBack={() => navigate('dashboard')} onNavigate={navigate} />;

    // ── Worker: Tasks ─────────────────────────────────────────
    case 'task-list':
      return <TaskList onNavigate={navigate} />;
    case 'task-detail':
      return <TaskDetail onBack={() => navigate('task-list')} />;
    case 'task-history':
      return <TaskHistory onBack={() => navigate('task-list')} onNavigate={navigate} />;

    // ── Worker: Training ──────────────────────────────────────
    case 'training':
      return <Training onNavigate={navigate} />;
    case 'course-card':
      return <CourseCard onBack={() => navigate('training')} onStart={() => navigate('lesson-text')} />;
    case 'lesson-text':
      return <LessonText onBack={() => navigate('course-card')} onNext={() => navigate('lesson-video')} />;
    case 'lesson-video':
      return <LessonVideo onBack={() => navigate('lesson-text')} onNext={() => navigate('quiz-question')} />;
    case 'quiz-question':
      return <QuizQuestion onBack={() => navigate('lesson-video')} onComplete={() => navigate('course-result')} />;
    case 'course-result':
      return <CourseResult onNext={() => navigate('training')} />;
    case 'practical-task':
      return <PracticalTask onBack={() => navigate('training')} onNavigate={navigate} />;
    case 'my-certificates':
      return <MyCertificates onBack={() => navigate('training')} onNavigate={navigate} />;

    // ── Worker: Gamification ──────────────────────────────────
    case 'gamification':
      return <Gamification onNavigate={navigate} />;
    case 'coins-balance':
      return <CoinsBalance onNavigate={navigate} />;
    case 'rewards-shop':
      return <RewardsShop onNavigate={navigate} />;
    case 'exchange-confirm':
      return <ExchangeConfirm onConfirm={navigate} onCancel={() => navigate('rewards-shop')} />;
    case 'factory-game':
      return (
        <FactoryGame
          onBack={() => navigate('gamification')}
          onNavigate={navigate}
          onUnlock={() => navigate('machine-unlock')}
          onRanking={() => navigate('factory-ranking')}
          onGoal={() => navigate('workshop-goal')}
        />
      );
    case 'machine-unlock':
      return (
        <MachineUnlock
          onBack={() => navigate('factory-game')}
          onNavigate={navigate}
          onViewFactory={() => navigate('factory-game')}
          onNext={() => navigate('factory-ranking')}
        />
      );
    case 'factory-ranking':
      return <FactoryRanking onBack={() => navigate('factory-game')} onNavigate={navigate} />;
    case 'workshop-goal':
      return <WorkshopGoal onBack={() => navigate('factory-game')} onNavigate={navigate} />;

    // ── Worker: Profile ───────────────────────────────────────
    case 'profile':
      return <Profile onNavigate={navigate} />;
    case 'digital-id':
      return <DigitalID onNavigate={navigate} />;
    case 'qualification-path':
      return <QualificationPath />;
    case 'personality-invite':
      return <PersonalityInvite onStart={() => navigate('personality-question')} onSkip={() => navigate('profile')} />;
    case 'personality-question':
      return <PersonalityQuestion onBack={() => navigate('personality-invite')} onComplete={() => navigate('personality-result')} />;
    case 'personality-result':
      return <PersonalityResult />;
    case 'profile-settings':
      return <ProfileSettings onBack={() => navigate('profile')} onNavigate={navigate} />;

    // ── Worker: Rating ────────────────────────────────────────
    case 'rating-detail':
      return <RatingDetail onBack={() => navigate('dashboard')} />;
    case 'rating-category':
      return <RatingCategory onBack={() => navigate('rating-detail')} onNavigate={navigate} />;
    case 'rating-history':
      return <RatingHistory onBack={() => navigate('rating-detail')} onNavigate={navigate} />;

    // ── Worker: Communications ────────────────────────────────
    case 'chat-list':
      return <ChatList onChatOpen={navigate} onBack={() => navigate('more')} onNavigate={navigate} />;
    case 'chat-dialog':
      return <ChatDialog onBack={() => navigate('chat-list')} onNavigate={navigate} />;
    case 'news-feed':
      return <NewsFeed onNewsOpen={navigate} onBack={() => navigate('more')} onNavigate={navigate} />;
    case 'news-article':
      return <NewsArticle onBack={() => navigate('news-feed')} onNavigate={navigate} />;

    // ── Worker: Documents ─────────────────────────────────────
    case 'doc-list':
      return <DocumentList onDocOpen={navigate} onBack={() => navigate('more')} onNavigate={navigate} />;
    case 'doc-view':
      return <DocumentView onBack={() => navigate('doc-list')} onNavigate={navigate} />;
    case 'safety-cert':
      return <SafetyCert onBack={() => navigate('doc-list')} onNavigate={navigate} />;

    // ── Worker: QR-сканер ─────────────────────────────────────
    case 'qr-scanner':
      return (
        <QRScanner
          onBack={() => navigate('dashboard')}
          onSuccess={() => navigate('active-shift')}
          onManual={() => navigate('shift-start')}
        />
      );

    // ── Worker: More ──────────────────────────────────────────
    case 'more':
      return <More onNavigate={navigate} />;

    // ── Master ────────────────────────────────────────────────
    case 'manager-dashboard':
      return <ManagerDashboard onNavigate={navigate} />;
    case 'manager-team':
      return <ManagerTeam onBack={() => navigate('manager-dashboard')} onNavigate={navigate} />;
    case 'manager-schedule':
      return <ManagerSchedule onBack={() => navigate('manager-dashboard')} />;
    case 'manager-equipment':
      return <ManagerEquipment onBack={() => navigate('manager-dashboard')} />;
    case 'manager-replacement':
      return <ManagerReplacement onBack={() => navigate('manager-dashboard')} />;
    case 'manager-formation':
      return <ManagerFormation onBack={() => navigate('manager-dashboard')} />;
    case 'manager-practical':
      return <ManagerPractical onBack={() => navigate('manager-dashboard')} />;
    case 'manager-worker-profile':
      return <ManagerWorkerProfile onBack={() => navigate('manager-team')} />;
    case 'manager-broadcast':
      return <ManagerBroadcast onBack={() => navigate('manager-dashboard')} />;
    case 'manager-forecast':
      return <ManagerForecast onBack={() => navigate('manager-dashboard')} />;
    case 'manager-ai':
      return <ManagerAI onBack={() => navigate('manager-dashboard')} onNavigate={navigate} />;
    case 'manager-goals':
      return <ManagerGoals onBack={() => navigate('manager-dashboard')} />;

    // ── HR ────────────────────────────────────────────────────
    case 'hr-dashboard':
      return <HRDashboard onNavigate={navigate} />;
    case 'hr-analytics':
      return <HRAnalytics onBack={() => navigate('hr-dashboard')} />;
    case 'hr-employees':
      return <HREmployees onBack={() => navigate('hr-dashboard')} onNavigate={navigate} />;
    case 'hr-employee-profile':
      return <HREmployeeProfile onBack={() => navigate('hr-employees')} />;
    case 'hr-timesheet':
      return <HRTimesheet onBack={() => navigate('hr-dashboard')} />;
    case 'hr-labour-report':
      return <HRLabourReport onBack={() => navigate('hr-dashboard')} />;
    case 'hr-requests':
      return <HRRequests onBack={() => navigate('hr-dashboard')} />;
    case 'hr-broadcast':
      return <HRBroadcast onBack={() => navigate('hr-dashboard')} />;
    case 'hr-training':
      return <HRTraining onBack={() => navigate('hr-dashboard')} onNavigate={navigate} />;
    case 'hr-course-builder':
      return <HRCourseBuilder onBack={() => navigate('hr-training')} />;
    case 'hr-course-ai':
      return <HRCourseAI onBack={() => navigate('hr-training')} />;
    case 'hr-settings-scaud':
      return <HRSettingsSCAUD onBack={() => navigate('hr-dashboard')} />;
    case 'hr-settings-company':
      return <HRSettingsCompany onBack={() => navigate('hr-dashboard')} />;
    case 'hr-settings-notifications':
      return <HRSettingsNotifications onBack={() => navigate('hr-dashboard')} />;
    case 'hr-disease-forecast':
      return <HRDiseaseForecast onBack={() => navigate('hr-dashboard')} />;
    case 'hr-burnout-forecast':
      return <HRBurnoutForecast onBack={() => navigate('hr-dashboard')} />;
    case 'hr-documents':
      return <HRDocuments onBack={() => navigate('hr-dashboard')} />;
    case 'hr-initiatives':
      return <HRInitiatives onBack={() => navigate('hr-dashboard')} />;
    case 'hr-gamification-settings':
      return <HRGamificationSettings onBack={() => navigate('hr-dashboard')} />;
    case 'hr-onboarding':
      return <HROnboarding onBack={() => navigate('hr-dashboard')} />;
    case 'hr-audit':
      return <HRAudit onBack={() => navigate('hr-dashboard')} onNavigate={navigate} />;
    case 'hr-assign-course':
      return <HRAssignCourse onBack={() => navigate('hr-training')} onNavigate={navigate} />;

    // ── Worker: Training P2 ───────────────────────────────────
    case 'course-marketplace':
      return <CourseMarketplace onBack={() => navigate('training')} onNavigate={navigate} />;

    // ── Worker: Communications P2 ─────────────────────────────
    case 'faq':
      return <FAQ onBack={() => navigate('more')} onNavigate={navigate} />;

    // ── Worker: System ────────────────────────────────────────
    case 'offline':
      return <OfflineScreen onRetry={() => navigate('dashboard')} onNavigate={navigate} />;

    // ── Worker: Adaptation ────────────────────────────────────
    case 'adaptation-plan':
      return (
        <AdaptationPlan
          onBack={() => navigate('profile')}
          onNavigate={navigate}
          onTaskOpen={() => navigate('adaptation-task')}
        />
      );
    case 'adaptation-task':
      return <AdaptationTask onBack={() => navigate('adaptation-plan')} onNavigate={navigate} />;
    case 'team-intro':
      return (
        <TeamIntro
          onBack={() => navigate('adaptation-plan')}
          onNavigate={navigate}
          onChatOpen={() => navigate('chat-list')}
        />
      );

    // ── Worker: Initiatives ───────────────────────────────────
    case 'initiative-submit':
      return (
        <InitiativeSubmit
          onBack={() => navigate('more')}
          onNavigate={navigate}
          onMyInitiatives={() => navigate('my-initiatives')}
        />
      );
    case 'my-initiatives':
      return (
        <MyInitiatives
          onBack={() => navigate('more')}
          onNavigate={navigate}
          onNewInitiative={() => navigate('initiative-submit')}
        />
      );

    // ── Worker: Clubs ─────────────────────────────────────────
    case 'club-list':
      return (
        <ClubList
          onBack={() => navigate('more')}
          onNavigate={navigate}
          onClub={() => navigate('club-page')}
          onCreate={() => navigate('club-create')}
        />
      );
    case 'club-page':
      return (
        <ClubPage
          onBack={() => navigate('club-list')}
          onNavigate={navigate}
          onPost={() => navigate('club-post')}
        />
      );
    case 'club-create':
      return (
        <ClubCreate
          onBack={() => navigate('club-list')}
          onNavigate={navigate}
          onCreated={() => navigate('club-list')}
        />
      );
    case 'club-post':
      return (
        <ClubPost
          onBack={() => navigate('club-page')}
          onNavigate={navigate}
        />
      );

    // ── Worker: SYS-05 Прогноз погоды ─────────────────────────
    case 'worker-forecast':
      return <WeatherForecast onBack={() => navigate('more')} onNavigate={navigate} />;

    // ── HR: P3 ────────────────────────────────────────────────
    case 'hr-daas':
      return <HRDaaS onNavigate={navigate} />;
    case 'hr-club-management':
      return <HRClubManagement onNavigate={navigate} />;

    default:
      return <Dashboard onNavigate={navigate} />;
  }
};

const App = () => (
  <AppProvider>
    <AppRouter />
  </AppProvider>
);

export default App;
