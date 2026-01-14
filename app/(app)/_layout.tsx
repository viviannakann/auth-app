import { Redirect, Slot } from 'expo-router';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { useAuth } from '../../contexts/AuthContext';
import { Routes } from '../../constants/Routes';
import { Colors, ContainerStyles } from '../../constants/AppTheme';

/**
 * App Layout - Protected Routes
 *
 * This layout wraps all authenticated app routes.
 * If user is not logged in, they are automatically redirected to login.
 *
 * Route group (app) = All routes that require authentication
 * Route group (public) = Login, signup (no auth needed)
 *
 * This is the standard Expo Router pattern for auth protection.
 */
export default function AppLayout() {
  const { user, isLoading } = useAuth();

  // Show loading spinner while checking auth
  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  // Redirect to login if not authenticated
  if (!user) {
    // User tried to access protected route without being logged in
    return <Redirect href={Routes.LOGIN} />;
  }

  // User is authenticated - render protected routes
  return <Slot />;
}

const styles = StyleSheet.create({
  container: ContainerStyles.centered,
});
