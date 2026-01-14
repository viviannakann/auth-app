/**
 * App Theme Constants
 * Centralized design tokens for consistency across all screens
 *
 * Benefits:
 * - Single source of truth for colors, spacing, etc.
 * - Easy to rebrand or create dark mode
 * - Type-safe with autocomplete
 * - Prevents magic values scattered in code
 */

export const Colors = {
  // Primary
  primary: '#007AFF',
  primaryLight: '#B0D4FF',
  primaryDark: '#0051D5',

  // Status
  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',
  info: '#5AC8FA',

  // Neutrals
  black: '#000',
  white: '#FFF',
  gray1: '#8E8E93',
  gray2: '#AEAEB2',
  gray3: '#C7C7CC',
  gray4: '#D1D1D6',
  gray5: '#E5E5EA',
  gray6: '#F2F2F7',

  // Backgrounds
  background: '#F2F2F7',
  cardBackground: '#FFF',
  errorBackground: '#FFEBEE',
  inputBackground: '#FFF',

  // Text
  textPrimary: '#000',
  textSecondary: '#8E8E93',
  textPlaceholder: '#8E8E93',
  textWhite: '#FFF',
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 40,
} as const;

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  round: 999,
} as const;

export const FontSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 24,
  xxl: 28,
  xxxl: 32,
} as const;

export const FontWeights = {
  normal: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

export const Shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  large: {
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
} as const;

/**
 * Common component heights
 */
export const Heights = {
  input: 56,
  button: 56,
  header: 60,
  tabBar: 80,
} as const;

/**
 * Password strength colors
 */
export const PasswordStrengthColors = {
  veryWeak: '#FF3B30',
  weak: '#FF9500',
  fair: '#FFCC00',
  strong: '#34C759',
  veryStrong: '#00C853',
} as const;

/**
 * Storage keys - centralized for consistency
 */
export const StorageKeys = {
  CURRENT_USER: '@auth_user',
  USERS_DATABASE: '@users_db',
} as const;

/**
 * Type exports for autocomplete and type safety
 */
export type Color = typeof Colors[keyof typeof Colors];
export type SpacingValue = typeof Spacing[keyof typeof Spacing];
export type BorderRadiusValue = typeof BorderRadius[keyof typeof BorderRadius];

/**
 * Helper function to create consistent spacing
 */
export const getSpacing = (...values: (keyof typeof Spacing)[]) => {
  return values.map(v => Spacing[v]).join(' ');
};

/**
 * Reusable Text Styles (like Flutter TextStyle)
 */
export const TextStyles = {
  // Headlines
  headline: {
    fontSize: FontSizes.xxl,
    fontWeight: FontWeights.bold,
    color: Colors.textPrimary,
  },
  title: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.semibold,
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.medium,
    color: Colors.textSecondary,
  },

  // Body text
  body: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.normal,
    color: Colors.textPrimary,
  },
  bodySecondary: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.normal,
    color: Colors.textSecondary,
  },

  // Small text
  caption: {
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.normal,
    color: Colors.textSecondary,
  },

  // Button text
  buttonText: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.textWhite,
  },

  // Link text
  link: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.medium,
    color: Colors.primary,
  },

  // Error text
  error: {
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.medium,
    color: Colors.error,
  },
} as const;

/**
 * Reusable Button Styles (like Flutter ButtonStyle)
 */
export const ButtonStyles = {
  primary: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.md,
    height: Heights.button,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    ...Shadows.large,
  },
  primaryDisabled: {
    backgroundColor: Colors.primaryLight,
  },

  secondary: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.gray5,
    height: Heights.button,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },

  text: {
    backgroundColor: 'transparent',
    height: Heights.button,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
} as const;

/**
 * Reusable Input Styles (like Flutter InputDecoration)
 */
export const InputStyles = {
  container: {
    marginBottom: Spacing.lg,
  },

  wrapper: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    backgroundColor: Colors.inputBackground,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.gray5,
    height: Heights.input,
    paddingHorizontal: Spacing.lg,
  },

  wrapperError: {
    borderColor: Colors.error,
    borderWidth: 2,
  },

  input: {
    flex: 1,
    fontSize: FontSizes.md,
    color: Colors.textPrimary,
  },

  icon: {
    marginRight: Spacing.sm,
  },

  iconButton: {
    padding: Spacing.sm,
  },
} as const;

/**
 * Reusable Card Styles
 */
export const CardStyles = {
  default: {
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    ...Shadows.medium,
  },

  flat: {
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
  },
} as const;

/**
 * Reusable Container Styles
 */
export const ContainerStyles = {
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  centered: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    backgroundColor: Colors.background,
  },

  header: {
    paddingTop: 60,
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
    alignItems: 'center' as const,
  },

  content: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
  },
} as const;

/**
 * Reusable Error Box Style
 */
export const ErrorBoxStyle = {
  container: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    backgroundColor: Colors.errorBackground,
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.lg,
  },
  icon: {
    marginRight: Spacing.sm,
  },
  text: {
    flex: 1,
    ...TextStyles.error,
  },
} as const;
