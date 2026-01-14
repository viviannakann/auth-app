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
import { useAuth } from '../contexts/AuthContext';
import { Routes } from '../constants/Routes';
import {
  Colors,
  Spacing,
  TextStyles,
  ButtonStyles,
  InputStyles,
  ErrorBoxStyle,
  ContainerStyles,
} from '../constants/AppTheme';

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    console.log('📝 Login submitted:', email);
    // Clear previous errors
    setError('');

    // Basic client-side validation
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);

    try {
      // Call login from AuthContext
      const result = await login(email, password);
      console.log('✅ Login result:', result);

      setIsLoading(false);

      if (!result.success) {
        console.log('❌ Login failed:', result.error);
        setError(result.error || 'Login failed');
      } else {
        console.log('✅ Login successful, navigating to home');
        // Navigate directly to home after successful login
        router.replace(Routes.HOME);
      }
    } catch (error) {
      console.error('❌ Login error:', error);
      setIsLoading(false);
      setError('An unexpected error occurred');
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
            <Ionicons name="log-in-outline" size={60} color={Colors.primary} />
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>Login to your account</Text>
          </View>

          {/* Error Message */}
          {error ? (
            <View style={styles.errorContainer}>
              <Ionicons name="alert-circle" size={20} color={Colors.error} />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          {/* Input Fields */}
          <View style={styles.inputContainer}>
            <View style={styles.inputWrapper}>
              <Ionicons name="mail-outline" size={20} color={Colors.textSecondary} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor={Colors.textPlaceholder}
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  setError(''); // Clear error when user types
                }}
                autoCapitalize="none"
                keyboardType="email-address"
                textContentType="none"
                editable={!isLoading}
              />
            </View>

            <View style={styles.inputWrapper}>
              <Ionicons name="lock-closed-outline" size={20} color={Colors.textSecondary} style={styles.inputIcon} />
              <TextInput
                style={[styles.input, styles.passwordInput]}
                placeholder="Password"
                placeholderTextColor={Colors.textPlaceholder}
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  setError(''); // Clear error when user types
                }}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                textContentType="none"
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
          </View>

          {/* Login Button */}
          <TouchableOpacity
            style={[styles.loginButton, isLoading && styles.loginButtonDisabled]}
            onPress={handleLogin}
            disabled={isLoading}
          >
            <Text style={styles.loginButtonText}>
              {isLoading ? 'Logging in...' : 'Login'}
            </Text>
          </TouchableOpacity>

          {/* Signup Link */}
          <View style={styles.signupContainer}>
            <Text style={styles.signupText}>Don&apos;t have an account? </Text>
            <TouchableOpacity onPress={() => router.push(Routes.SIGNUP)} disabled={isLoading}>
              <Text style={styles.signupLink}>Sign Up</Text>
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
  inputWrapper: {
    ...InputStyles.wrapper,
    marginBottom: Spacing.lg,
  },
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
  loginButton: ButtonStyles.primary,
  loginButtonDisabled: ButtonStyles.primaryDisabled,
  loginButtonText: TextStyles.buttonText,
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: Spacing.xl,
  },
  signupText: TextStyles.bodySecondary,
  signupLink: TextStyles.link,
});
