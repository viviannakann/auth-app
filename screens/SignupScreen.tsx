import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuth } from '../contexts/AuthContext';
import { signupSchema, SignupFormData, getPasswordStrength } from '../utils/validation';
import { Routes } from '../constants/Routes';
import {
  Colors,
  Spacing,
  TextStyles,
  ButtonStyles,
  InputStyles,
  ErrorBoxStyle,
  ContainerStyles,
  PasswordStrengthColors,
} from '../constants/AppTheme';

export default function SignupScreen() {
  const router = useRouter();
  const { signup } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  // React Hook Form with Zod validation (like Flutter's reactive_forms)
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    mode: 'onChange', // Real-time validation
  });

  const password = watch('password', '');
  const passwordStrength = getPasswordStrength(password);

  const onSubmit = async (data: SignupFormData) => {
    console.log('📝 Signup submitted:', data.email);
    setApiError('');
    setIsLoading(true);

    try {
      const result = await signup(data.name, data.email, data.password);
      console.log('✅ Signup result:', result);

      setIsLoading(false);

      if (!result.success) {
        console.log('❌ Signup failed:', result.error);
        setApiError(result.error || 'Signup failed');
      } else {
        console.log('✅ Signup successful, navigating to home');
        // Navigate directly to home after successful signup
        router.replace(Routes.HOME);
      }
    } catch (error) {
      console.error('❌ Signup error:', error);
      setIsLoading(false);
      setApiError('An unexpected error occurred');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Ionicons name="person-add-outline" size={60} color={Colors.primary} />
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Sign up to get started</Text>
          </View>

          {/* API Error Message */}
          {apiError ? (
            <View style={styles.errorContainer}>
              <Ionicons name="alert-circle" size={20} color={Colors.error} />
              <Text style={styles.errorText}>{apiError}</Text>
            </View>
          ) : null}

          {/* Input Fields with React Hook Form */}
          <View style={styles.inputContainer}>
            {/* Name Field */}
            <Controller
              control={control}
              name="name"
              render={({ field: { onChange, onBlur, value } }) => (
                <View style={styles.fieldContainer}>
                  <View style={styles.inputWrapper}>
                    <Ionicons name="person-outline" size={20} color={Colors.textSecondary} style={styles.inputIcon} />
                    <TextInput
                      style={styles.input}
                      placeholder="Full Name"
                      placeholderTextColor={Colors.textPlaceholder}
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      autoCapitalize="words"
                      autoComplete="off"
                      editable={!isLoading}
                    />
                  </View>
                  {errors.name && (
                    <Text style={styles.fieldError}>{errors.name.message}</Text>
                  )}
                </View>
              )}
            />

            {/* Email Field */}
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <View style={styles.fieldContainer}>
                  <View style={styles.inputWrapper}>
                    <Ionicons name="mail-outline" size={20} color={Colors.textSecondary} style={styles.inputIcon} />
                    <TextInput
                      style={styles.input}
                      placeholder="Email"
                      placeholderTextColor={Colors.textPlaceholder}
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      autoCapitalize="none"
                      keyboardType="email-address"
                      autoComplete="off"
                      editable={!isLoading}
                    />
                  </View>
                  {errors.email && (
                    <Text style={styles.fieldError}>{errors.email.message}</Text>
                  )}
                </View>
              )}
            />

            {/* Password Field */}
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <View style={styles.fieldContainer}>
                  <View style={styles.inputWrapper}>
                    <Ionicons name="lock-closed-outline" size={20} color={Colors.textSecondary} style={styles.inputIcon} />
                    <TextInput
                      style={[styles.input, styles.passwordInput]}
                      placeholder="Password"
                      placeholderTextColor={Colors.textPlaceholder}
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      secureTextEntry={!showPassword}
                      autoCapitalize="none"
                      autoComplete="off"
                      editable={!isLoading}
                    />
                    <TouchableOpacity
                      onPress={() => setShowPassword(!showPassword)}
                      style={styles.eyeIcon}
                    >
                      <Ionicons
                        name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                        size={20}
                        color={Colors.textSecondary}
                      />
                    </TouchableOpacity>
                  </View>
                  {errors.password && (
                    <Text style={styles.fieldError}>{errors.password.message}</Text>
                  )}

                  {/* Password Strength Indicator */}
                  {password && (
                    <View style={styles.passwordStrengthContainer}>
                      <View style={styles.strengthBars}>
                        {[1, 2, 3, 4, 5].map((bar) => (
                          <View
                            key={bar}
                            style={[
                              styles.strengthBar,
                              bar <= passwordStrength.score && {
                                backgroundColor: passwordStrength.color,
                              },
                            ]}
                          />
                        ))}
                      </View>
                      <Text style={[styles.strengthText, { color: passwordStrength.color }]}>
                        {passwordStrength.label}
                      </Text>
                    </View>
                  )}

                  {/* Password Requirements Checklist */}
                  {password && (
                    <View style={styles.requirementsContainer}>
                      <Text style={styles.requirementsTitle}>Password Requirements:</Text>
                      <View style={styles.requirement}>
                        <Ionicons
                          name={passwordStrength.checks.length ? 'checkmark-circle' : 'close-circle'}
                          size={16}
                          color={passwordStrength.checks.length ? Colors.success : Colors.textSecondary}
                        />
                        <Text style={styles.requirementText}>At least 8 characters</Text>
                      </View>
                      <View style={styles.requirement}>
                        <Ionicons
                          name={passwordStrength.checks.uppercase ? 'checkmark-circle' : 'close-circle'}
                          size={16}
                          color={passwordStrength.checks.uppercase ? Colors.success : Colors.textSecondary}
                        />
                        <Text style={styles.requirementText}>One uppercase letter</Text>
                      </View>
                      <View style={styles.requirement}>
                        <Ionicons
                          name={passwordStrength.checks.lowercase ? 'checkmark-circle' : 'close-circle'}
                          size={16}
                          color={passwordStrength.checks.lowercase ? Colors.success : Colors.textSecondary}
                        />
                        <Text style={styles.requirementText}>One lowercase letter</Text>
                      </View>
                      <View style={styles.requirement}>
                        <Ionicons
                          name={passwordStrength.checks.number ? 'checkmark-circle' : 'close-circle'}
                          size={16}
                          color={passwordStrength.checks.number ? Colors.success : Colors.textSecondary}
                        />
                        <Text style={styles.requirementText}>One number</Text>
                      </View>
                      <View style={styles.requirement}>
                        <Ionicons
                          name={passwordStrength.checks.special ? 'checkmark-circle' : 'close-circle'}
                          size={16}
                          color={passwordStrength.checks.special ? Colors.success : Colors.textSecondary}
                        />
                        <Text style={styles.requirementText}>One special character (@$!%*?&#)</Text>
                      </View>
                    </View>
                  )}
                </View>
              )}
            />
          </View>

          {/* Signup Button */}
          <TouchableOpacity
            style={[styles.signupButton, isLoading && styles.signupButtonDisabled]}
            onPress={handleSubmit(onSubmit)}
            disabled={isLoading}
          >
            <Text style={styles.signupButtonText}>
              {isLoading ? 'Creating Account...' : 'Sign Up'}
            </Text>
          </TouchableOpacity>

          {/* Login Link */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.push(Routes.LOGIN)} disabled={isLoading}>
              <Text style={styles.loginLink}>Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: ContainerStyles.screen,
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    padding: Spacing.xl,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing.xxxl,
  },
  title: {
    ...TextStyles.headline,
    marginTop: Spacing.lg,
  },
  subtitle: {
    ...TextStyles.subtitle,
    marginTop: Spacing.sm,
  },
  errorContainer: ErrorBoxStyle.container,
  errorText: ErrorBoxStyle.text,
  inputContainer: {
    marginBottom: Spacing.xl,
  },
  fieldContainer: {
    marginBottom: Spacing.lg,
  },
  inputWrapper: InputStyles.wrapper,
  inputIcon: InputStyles.icon,
  input: InputStyles.input,
  passwordInput: {
    paddingRight: 40,
  },
  eyeIcon: {
    position: 'absolute',
    right: Spacing.lg,
    padding: Spacing.xs,
  },
  fieldError: {
    ...TextStyles.error,
    marginTop: 6,
    marginLeft: Spacing.lg,
  },
  passwordStrengthContainer: {
    marginTop: Spacing.md,
  },
  strengthBars: {
    flexDirection: 'row',
    gap: 4,
    marginBottom: 6,
  },
  strengthBar: {
    flex: 1,
    height: 4,
    backgroundColor: Colors.gray5,
    borderRadius: 2,
  },
  strengthText: {
    ...TextStyles.caption,
    fontWeight: '600',
    textAlign: 'right',
  },
  requirementsContainer: {
    marginTop: Spacing.md,
    padding: Spacing.md,
    backgroundColor: Colors.gray6,
    borderRadius: Spacing.sm,
  },
  requirementsTitle: {
    ...TextStyles.caption,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  requirement: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  requirementText: {
    ...TextStyles.caption,
    color: Colors.textSecondary,
    marginLeft: Spacing.sm,
  },
  signupButton: ButtonStyles.primary,
  signupButtonDisabled: ButtonStyles.primaryDisabled,
  signupButtonText: TextStyles.buttonText,
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: Spacing.xl,
  },
  loginText: TextStyles.bodySecondary,
  loginLink: TextStyles.link,
});
