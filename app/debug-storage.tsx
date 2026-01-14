import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { Routes } from '../constants/Routes';
import {
  Colors,
  Spacing,
  TextStyles,
  CardStyles,
  ContainerStyles,
  BorderRadius,
  Shadows,
} from '../constants/AppTheme';

export default function DebugStorageScreen() {
  const router = useRouter();
  const { logout } = useAuth();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [allUsers, setAllUsers] = useState<any[]>([]);

  useEffect(() => {
    loadStorage();
  }, []);

  const loadStorage = async () => {
    try {
      // Get current logged-in user
      const userJson = await AsyncStorage.getItem('@auth_user');
      setCurrentUser(userJson ? JSON.parse(userJson) : null);

      // Get all registered users (hide passwords for security)
      const usersJson = await AsyncStorage.getItem('@users_db');
      const users = usersJson ? JSON.parse(usersJson) : [];
      const usersWithoutPasswords = users.map((user: any) => ({
        name: user.name,
        email: user.email,
        password: '[HIDDEN]',
      }));
      setAllUsers(usersWithoutPasswords);
    } catch (error) {
      console.error('Error loading storage:', error);
    }
  };

  const clearAllStorage = async () => {
    Alert.alert(
      'Clear All Storage?',
      'This will delete all data and log you out. Are you sure?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: async () => {
            try {
              console.log('🗑️ Clearing all storage...');

              // Clear AsyncStorage
              await AsyncStorage.clear();

              // Logout (clears AuthContext state)
              await logout();

              console.log('✅ Storage cleared, redirecting to login');

              // Navigate to login
              router.replace(Routes.LOGIN);
            } catch (error) {
              console.error('❌ Error clearing storage:', error);
              Alert.alert('Error', 'Failed to clear storage');
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.primary} />
        </TouchableOpacity>
        <Text style={styles.title}>Storage Debug</Text>
        <TouchableOpacity onPress={clearAllStorage} style={styles.clearButton}>
          <Text style={styles.clearText}>Clear All</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* Current User */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            📱 Current User (@auth_user)
          </Text>
          <View style={styles.card}>
            <Text style={styles.json}>
              {currentUser ? JSON.stringify(currentUser, null, 2) : 'No user logged in'}
            </Text>
          </View>
        </View>

        {/* All Users */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            👥 All Registered Users (@users_db)
          </Text>
          <View style={styles.card}>
            <Text style={styles.json}>
              {allUsers.length > 0
                ? JSON.stringify(allUsers, null, 2)
                : 'No users registered'}
            </Text>
          </View>
        </View>

        {/* Explanation */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ℹ️ How It Works</Text>
          <View style={styles.card}>
            <Text style={styles.explanation}>
              • @auth_user: Current session (password removed){'\n'}
              • @users_db: All users (passwords hidden for security){'\n'}
              • When you signup: Added to @users_db with hashed password{'\n'}
              • When you login: Saved to @auth_user without password{'\n'}
              • When you logout: @auth_user is cleared{'\n'}
              • Clear All: Deletes everything and redirects to login{'\n'}
              • Persists across app restarts!
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.refreshButton} onPress={loadStorage}>
          <Ionicons name="refresh" size={20} color={Colors.white} />
          <Text style={styles.refreshText}>Refresh</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: ContainerStyles.screen,
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray5,
  },
  backButton: {
    padding: Spacing.sm,
  },
  title: {
    ...TextStyles.title,
  },
  clearButton: {
    padding: Spacing.sm,
  },
  clearText: {
    color: Colors.error,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: Spacing.lg,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    ...TextStyles.title,
    marginBottom: Spacing.md,
  },
  card: CardStyles.default,
  json: {
    fontFamily: 'Courier',
    ...TextStyles.caption,
    color: Colors.textPrimary,
  },
  explanation: {
    ...TextStyles.caption,
    lineHeight: 22,
  },
  refreshButton: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: Spacing.lg,
  },
  refreshText: {
    ...TextStyles.buttonText,
    marginLeft: Spacing.sm,
  },
});
