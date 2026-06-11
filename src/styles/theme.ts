export const colors = {
  cloudBlue: '#3B82F6',
  cloudBlueLight: '#60A5FA',
  techCyan: '#06B6D4',
  techCyanGlow: '#22D3EE',
  completedGreen: '#10B981',
  riskRed: '#EF4444',
  warningAmber: '#F59E0B',
  awsOrange: '#FF9900',

  bgPrimary: '#0F172A',
  bgSecondary: '#1E293B',
  bgTertiary: '#334155',

  textPrimary: '#F8FAFC',
  textSecondary: '#CBD5E1',
  textMuted: '#64748B',

  agentColors: {
    'cloud-architect': '#3B82F6',
    'ai-specialist': '#8B5CF6',
    'automation': '#06B6D4',
    'security': '#EF4444',
    'finops': '#F59E0B',
    'delivery': '#10B981',
  } as Record<string, string>,
};

export const animation = {
  screenTransition: { duration: 0.3, ease: 'easeInOut' as const },
  agentGlow: { duration: 0.4, ease: 'easeOut' as const },
  packetTravel: { duration: 1.2, ease: 'linear' as const },
  pulseLoop: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' as const },
  feedMessage: { duration: 0.3, ease: 'easeOut' as const },
  stagger: { staggerChildren: 0.1 },
};
