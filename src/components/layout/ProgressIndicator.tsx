import { useNavigation } from '../../contexts/NavigationContext';
import { SCREEN_ORDER } from '../../types';

const screenLabels: Record<string, string> = {
  'landing': 'Inicio',
  'challenge-input': 'Desafío',
  'board-activation': 'Análisis',
  'specialist-reviews': 'Especialistas',
  'consensus-decision': 'Consenso',
  'architecture': 'Arquitectura',
  'roadmap': 'Roadmap',
  'summary': 'Resumen',
};

export function ProgressIndicator() {
  const { state, currentScreenIndex, goToScreen } = useNavigation();
  const furthestIdx = SCREEN_ORDER.indexOf(state.furthestReached);

  return (
    <div className="bg-bg-secondary/80 backdrop-blur-sm border-b border-bg-tertiary px-6 py-3 flex items-center justify-center gap-2">
      {SCREEN_ORDER.map((screen, idx) => {
        const isActive = idx === currentScreenIndex;
        const isCompleted = idx < furthestIdx;
        const isAccessible = idx <= furthestIdx;

        return (
          <button
            key={screen}
            onClick={() => isAccessible && goToScreen(screen)}
            disabled={!isAccessible}
            className={`flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium transition-all duration-200 ${
              isActive
                ? 'bg-cloud-blue/20 text-cloud-blue border border-cloud-blue/30'
                : isCompleted
                  ? 'text-success-green hover:bg-success-green/10 cursor-pointer'
                  : isAccessible
                    ? 'text-text-secondary hover:bg-bg-tertiary/50 cursor-pointer'
                    : 'text-text-muted/40 cursor-not-allowed'
            }`}
          >
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold border ${
              isActive
                ? 'border-cloud-blue bg-cloud-blue/20 text-cloud-blue'
                : isCompleted
                  ? 'border-success-green bg-success-green/20 text-success-green'
                  : 'border-bg-tertiary bg-bg-tertiary/30 text-text-muted'
            }`}>
              {isCompleted ? '✓' : idx + 1}
            </span>
            <span className="hidden md:inline">{screenLabels[screen]}</span>
          </button>
        );
      })}
    </div>
  );
}
