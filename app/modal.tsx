import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Ionicons } from '@expo/vector-icons';
import { Link, router } from 'expo-router';
import React from 'react';
import { Linking, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function ModalScreen() {
  const handleRainView = () => {
    Linking.openURL('https://www.windy.com/');
  };

  const handleClothesView = () => {
    router.push("/(tabs)/clothes");
  };

  const handleSettingsView = () => {
    router.push("/(tabs)/settings");
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title" style={styles.headerTitle}>Quick Access</ThemedText>
        <ThemedText style={styles.headerSubtitle}>Navigate to your favorite features</ThemedText>
      </View>

      <View style={styles.cardsContainer}>
        {/* Rain Status */}
        <TouchableOpacity 
          style={styles.card} 
          onPress={handleRainView}
          activeOpacity={0.7}
        >
          <View style={[styles.iconContainer, { backgroundColor: '#E3F2FD' }]}>
            <Ionicons name="cloud-outline" size={40} color="#4A90E2" />
          </View>
          <View style={styles.cardContent}>
            <ThemedText style={styles.cardTitle}>Rain Status</ThemedText>
            <ThemedText style={styles.cardSubtitle}>Check weather forecast</ThemedText>
          </View>
          <View style={styles.arrowContainer}>
            <Ionicons name="chevron-forward" size={24} color="#4A90E2" />
          </View>
        </TouchableOpacity>

        {/* Clothes Status */}
        <TouchableOpacity 
          style={styles.card} 
          onPress={handleClothesView}
          activeOpacity={0.7}
        >
          <View style={[styles.iconContainer, { backgroundColor: '#FFF3E0' }]}>
            <Ionicons name="shirt-outline" size={40} color="#FF9800" />
          </View>
          <View style={styles.cardContent}>
            <ThemedText style={styles.cardTitle}>Clothes Status</ThemedText>
            <ThemedText style={styles.cardSubtitle}>Monitor drying conditions</ThemedText>
          </View>
          <View style={styles.arrowContainer}>
            <Ionicons name="chevron-forward" size={24} color="#FF9800" />
          </View>
        </TouchableOpacity>

        {/* Settings */}
        <TouchableOpacity 
          style={styles.card} 
          onPress={handleSettingsView}
          activeOpacity={0.7}
        >
          <View style={[styles.iconContainer, { backgroundColor: '#F3E5F5' }]}>
            <Ionicons name="settings-outline" size={40} color="#9C27B0" />
          </View>
          <View style={styles.cardContent}>
            <ThemedText style={styles.cardTitle}>Settings</ThemedText>
            <ThemedText style={styles.cardSubtitle}>Customize your experience</ThemedText>
          </View>
          <View style={styles.arrowContainer}>
            <Ionicons name="chevron-forward" size={24} color="#9C27B0" />
          </View>
        </TouchableOpacity>
      </View>

      <Link href="/" dismissTo style={styles.linkContainer}>
        <View style={styles.homeButton}>
          <Ionicons name="home" size={20} color="#4A90E2" />
          <ThemedText style={styles.linkText}>Back to Home</ThemedText>
        </View>
      </Link>

    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 32,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#2C3E50',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#7F8C8D',
    fontWeight: '500',
  },
  cardsContainer: {
    flex: 1,
    gap: 16,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#7F8C8D',
    fontWeight: '500',
  },
  arrowContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkContainer: {
    marginTop: 'auto',
    alignItems: 'center',
  },
  homeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    gap: 10,
    borderWidth: 1,
    borderColor: '#E3F2FD',
  },
  linkText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4A90E2',
  },
});