import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../contexts/AuthContext';
import { Routes } from '../constants/Routes';
import { Colors, ContainerStyles } from '../constants/AppTheme';

export default function Index() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    if (user) {
      // User is logged in, redirect to home
      router.replace(Routes.HOME);
    } else {
      // User is not logged in, redirect to login
      router.replace(Routes.LOGIN);
    }
  }, [user, isLoading, router]);

  // Show loading screen while checking auth
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={Colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: ContainerStyles.centered,
});
