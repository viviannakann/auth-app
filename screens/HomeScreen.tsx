import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAuth } from '../contexts/AuthContext';
import { Routes } from '../constants/Routes';
import {
  Colors,
  Spacing,
  TextStyles,
  ButtonStyles,
  CardStyles,
  ContainerStyles,
  BorderRadius,
  Shadows,
} from '../constants/AppTheme';

export default function HomeScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    console.log('🚪 Logout initiated');
    await logout();
    console.log('✅ Logout successful, navigating to login');
    // Clear navigation stack and navigate to login
    router.replace(Routes.LOGIN);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <Ionicons name="person" size={50} color={Colors.white} />
          </View>
          <Text style={styles.title}>Welcome!</Text>
        </View>

        {/* User Info Card */}
        <View style={styles.userInfoCard}>
          <View style={styles.infoRow}>
            <View style={styles.iconWrapper}>
              <Ionicons name="person-outline" size={24} color={Colors.primary} />
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Name</Text>
              <Text style={styles.infoValueSmall}>{user?.name}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={styles.iconWrapper}>
              <Ionicons name="mail-outline" size={24} color={Colors.primary} />
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Email</Text>
              <Text style={styles.infoValueSmall}>{user?.email}</Text>
            </View>
          </View>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={24} color={Colors.white} />
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>

        {/* Debug Storage Button - only visible in development */}
        {__DEV__ && (
          <TouchableOpacity
            style={styles.debugButton}
            onPress={() => router.push(Routes.DEBUG_STORAGE)}
          >
            <Ionicons name="code-outline" size={20} color={Colors.primary} />
            <Text style={styles.debugButtonText}>View Storage (Debug)</Text>
          </TouchableOpacity>
        )}

        {/* Footer Info */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>You are successfully logged in!</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: ContainerStyles.screen,
  content: {
    flex: 1,
    padding: Spacing.xl,
  },
  header: {
    alignItems: 'center',
    marginTop: Spacing.xxxl,
    marginBottom: Spacing.xxxl,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.large,
  },
  title: {
    ...TextStyles.headline,
    marginTop: Spacing.lg,
  },
  userInfoCard: {
    ...CardStyles.default,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.xxl,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.lg,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    ...TextStyles.caption,
    marginBottom: Spacing.xs,
  },
  infoValue: {
    ...TextStyles.title,
  },
  infoValueSmall: {
    ...TextStyles.body,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.gray5,
    marginVertical: Spacing.lg,
  },
  logoutButton: {
    ...ButtonStyles.primary,
    backgroundColor: Colors.error,
    flexDirection: 'row',
    shadowColor: Colors.error,
  },
  logoutButtonText: {
    ...TextStyles.buttonText,
    marginLeft: Spacing.sm,
  },
  footer: {
    marginTop: Spacing.xxl,
    alignItems: 'center',
  },
  debugButton: {
    ...ButtonStyles.secondary,
    height: 50,
    flexDirection: 'row',
    marginTop: Spacing.lg,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  debugButtonText: {
    ...TextStyles.link,
    marginLeft: Spacing.sm,
  },
  footerText: {
    ...TextStyles.caption,
  },
});
