import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";

export default function ClothesScreen() {
  return (
    <ThemedView style={styles.container}>
      <View style={styles.headerSection}>
        <View style={styles.iconContainer}>
          <View style={styles.iconGlow} />
          <Ionicons name="shirt-outline" size={80} color="#FFFFFF" />
        </View>

        <ThemedText type="title" style={styles.title}>
          Clothes Drying Status
        </ThemedText>
        <ThemedText style={styles.subtitle}>Real-time weather monitoring</ThemedText>
      </View>

      <View style={styles.statusCard}>
        <View style={styles.cardHeader}>
          <View style={styles.statusBadge}>
            <View style={styles.activeDot} />
            <ThemedText style={styles.badgeText}>Active</ThemedText>
          </View>
          <ThemedText style={styles.timestamp}>Updated 2 mins ago</ThemedText>
        </View>

        <View style={styles.statusItem}>
          <View style={styles.checkIconWrapper}>
            <Ionicons name="checkmark-circle" size={24} color="#27AE60" />
          </View>
          <View style={styles.statusTextWrapper}>
            <ThemedText style={styles.statusTitle}>Clothes are currently drying</ThemedText>
            <ThemedText style={styles.statusSubtext}>Perfect outdoor conditions</ThemedText>
          </View>
        </View>

        <View style={styles.statusItem}>
          <View style={styles.checkIconWrapper}>
            <Ionicons name="checkmark-circle" size={24} color="#27AE60" />
          </View>
          <View style={styles.statusTextWrapper}>
            <ThemedText style={styles.statusTitle}>No rain for the next 2 hours</ThemedText>
            <ThemedText style={styles.statusSubtext}>Clear skies ahead</ThemedText>
          </View>
        </View>

        <View style={styles.statusItem}>
          <View style={styles.checkIconWrapper}>
            <Ionicons name="checkmark-circle" size={24} color="#27AE60" />
          </View>
          <View style={styles.statusTextWrapper}>
            <ThemedText style={styles.statusTitle}>Humidity: 61%</ThemedText>
            <ThemedText style={styles.statusSubtext}>Optimal drying level</ThemedText>
          </View>
        </View>

        <View style={styles.statusItem}>
          <View style={styles.checkIconWrapper}>
            <Ionicons name="checkmark-circle" size={24} color="#27AE60" />
          </View>
          <View style={styles.statusTextWrapper}>
            <ThemedText style={styles.statusTitle}>Recommended: Safe to hang outside</ThemedText>
            <ThemedText style={styles.statusSubtext}>Est. dry time: 2-3 hours</ThemedText>
          </View>
        </View>
      </View>

      <View style={styles.recommendationBanner}>
        <View style={styles.bannerGlow} />
        <Ionicons name="sunny" size={32} color="#F39C12" />
        <View style={styles.bannerTextContainer}>
          <ThemedText style={styles.bannerTitle}>Perfect drying conditions!</ThemedText>
          <ThemedText style={styles.bannerSubtext}>Your clothes will dry quickly today</ThemedText>
        </View>
      </View>

      <View style={styles.tipContainer}>
        <Ionicons name="bulb-outline" size={20} color="#4A90E2" />
        <ThemedText style={styles.tipText}>Tip: Turn clothes inside out for faster drying</ThemedText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#F5F7FA',
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  iconContainer: {
    position: 'relative',
    backgroundColor: '#4A90E2',
    padding: 30,
    borderRadius: 30,
    marginBottom: 20,
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
  },
  iconGlow: {
    position: 'absolute',
    top: -10,
    left: -10,
    right: -10,
    bottom: -10,
    backgroundColor: '#4A90E2',
    opacity: 0.3,
    borderRadius: 40,
    zIndex: -1,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 8,
    color: '#2C3E50',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#7F8C8D',
    fontWeight: '500',
  },
  statusCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ECF0F1',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F8F5',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    gap: 8,
  },
  activeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#27AE60',
  },
  badgeText: {
    color: '#27AE60',
    fontWeight: '700',
    fontSize: 13,
  },
  timestamp: {
    fontSize: 12,
    color: '#95A5A6',
    fontWeight: '500',
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
    gap: 14,
  },
  checkIconWrapper: {
    backgroundColor: '#E8F8F5',
    padding: 10,
    borderRadius: 14,
  },
  statusTextWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 4,
  },
  statusSubtext: {
    fontSize: 14,
    color: '#7F8C8D',
  },
  recommendationBanner: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9E6',
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
    gap: 16,
    borderWidth: 2,
    borderColor: '#F39C12',
    overflow: 'hidden',
    shadowColor: '#F39C12',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 5,
  },
  bannerGlow: {
    position: 'absolute',
    top: -30,
    right: -30,
    width: 120,
    height: 120,
    backgroundColor: '#F39C12',
    opacity: 0.15,
    borderRadius: 60,
  },
  bannerTextContainer: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#D68910',
    marginBottom: 4,
  },
  bannerSubtext: {
    fontSize: 14,
    color: '#9B7E3A',
    fontWeight: '500',
  },
  tipContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBF4FF',
    padding: 16,
    borderRadius: 16,
    gap: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#4A90E2',
  },
  tipText: {
    fontSize: 14,
    color: '#4A6FA5',
    fontWeight: '600',
    flex: 1,
  },
});