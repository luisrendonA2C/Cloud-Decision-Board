import { AnimatePresence, motion } from 'framer-motion';
import { NavigationProvider, useNavigation } from './contexts/NavigationContext';
import { LandingScreen } from './screens/LandingScreen';
import { ChallengeInputScreen } from './screens/ChallengeInputScreen';
import { BoardActivationScreen } from './screens/BoardActivationScreen';
import { SpecialistReviewsScreen } from './screens/SpecialistReviewsScreen';
import { ConsensusDecisionScreen } from './screens/ConsensusDecisionScreen';
import { ArchitectureScreen } from './screens/ArchitectureScreen';
import { RoadmapScreen } from './screens/RoadmapScreen';
import { SummaryScreen } from './screens/SummaryScreen';
import { ProgressIndicator } from './components/layout/ProgressIndicator';
import type { ScreenId } from './types';

function ScreenRouter() {
  const { state } = useNavigation();

  const screens: Record<ScreenId, React.ReactNode> = {
    'landing': <LandingScreen />,
    'challenge-input': <ChallengeInputScreen />,
    'board-activation': <BoardActivationScreen />,
    'specialist-reviews': <SpecialistReviewsScreen />,
    'consensus-decision': <ConsensusDecisionScreen />,
    'architecture': <ArchitectureScreen />,
    'roadmap': <RoadmapScreen />,
    'summary': <SummaryScreen />,
  };

  return (
    <div className="min-h-screen bg-bg-primary flex flex-col">
      {state.currentScreen !== 'landing' && (
        <ProgressIndicator />
      )}
      <div className="flex-1 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={state.currentScreen}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="h-full"
          >
            {screens[state.currentScreen]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <NavigationProvider>
      <ScreenRouter />
    </NavigationProvider>
  );
}
