import { createContext, useContext, useReducer, type ReactNode } from 'react';
import { type NavigationState, type ScreenId, type ChallengeFormData, type DemoScenarioId, type MockResults, SCREEN_ORDER } from '../types';

// ===== Actions =====
type NavigationAction =
  | { type: 'NAVIGATE_FORWARD' }
  | { type: 'NAVIGATE_TO'; screen: ScreenId }
  | { type: 'SET_CHALLENGE'; data: ChallengeFormData; scenario: DemoScenarioId | null; results: MockResults }
  | { type: 'MARK_COMPLETE'; screen: ScreenId }
  | { type: 'RESET' };

// ===== Context Value =====
interface NavigationContextValue {
  state: NavigationState;
  currentScreenIndex: number;
  canGoForward: boolean;
  goForward: () => void;
  goToScreen: (screen: ScreenId) => void;
  setChallenge: (data: ChallengeFormData, scenario: DemoScenarioId | null, results: MockResults) => void;
  markComplete: (screen: ScreenId) => void;
  reset: () => void;
}

const initialState: NavigationState = {
  currentScreen: 'landing',
  furthestReached: 'landing',
  challengeData: null,
  selectedScenario: null,
  mockResults: null,
};

function getIndex(screen: ScreenId): number {
  return SCREEN_ORDER.indexOf(screen);
}

function reducer(state: NavigationState, action: NavigationAction): NavigationState {
  switch (action.type) {
    case 'NAVIGATE_FORWARD': {
      const currentIdx = getIndex(state.currentScreen);
      if (currentIdx >= SCREEN_ORDER.length - 1) return state;
      const nextScreen = SCREEN_ORDER[currentIdx + 1];
      const nextIdx = currentIdx + 1;
      const furthestIdx = getIndex(state.furthestReached);
      return {
        ...state,
        currentScreen: nextScreen,
        furthestReached: nextIdx > furthestIdx ? nextScreen : state.furthestReached,
      };
    }
    case 'NAVIGATE_TO': {
      const targetIdx = getIndex(action.screen);
      const furthestIdx = getIndex(state.furthestReached);
      if (targetIdx <= furthestIdx) {
        return { ...state, currentScreen: action.screen };
      }
      return state;
    }
    case 'SET_CHALLENGE':
      return {
        ...state,
        challengeData: action.data,
        selectedScenario: action.scenario,
        mockResults: action.results,
      };
    case 'MARK_COMPLETE': {
      const completeIdx = getIndex(action.screen);
      const furthestIdx = getIndex(state.furthestReached);
      if (completeIdx >= furthestIdx) {
        const nextScreen = completeIdx < SCREEN_ORDER.length - 1
          ? SCREEN_ORDER[completeIdx + 1]
          : action.screen;
        return {
          ...state,
          furthestReached: completeIdx >= furthestIdx ? nextScreen : state.furthestReached,
        };
      }
      return state;
    }
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

const NavigationContext = createContext<NavigationContextValue | null>(null);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const currentScreenIndex = getIndex(state.currentScreen);
  const furthestIndex = getIndex(state.furthestReached);
  const canGoForward = currentScreenIndex < furthestIndex;

  const value: NavigationContextValue = {
    state,
    currentScreenIndex,
    canGoForward,
    goForward: () => dispatch({ type: 'NAVIGATE_FORWARD' }),
    goToScreen: (screen) => dispatch({ type: 'NAVIGATE_TO', screen }),
    setChallenge: (data, scenario, results) => dispatch({ type: 'SET_CHALLENGE', data, scenario, results }),
    markComplete: (screen) => dispatch({ type: 'MARK_COMPLETE', screen }),
    reset: () => dispatch({ type: 'RESET' }),
  };

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const ctx = useContext(NavigationContext);
  if (!ctx) throw new Error('useNavigation must be inside NavigationProvider');
  return ctx;
}
