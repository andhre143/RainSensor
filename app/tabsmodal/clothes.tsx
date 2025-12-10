import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";

export default function ClothesScreen() {
  return (
    <ThemedView style={styles.container}>
      {/* Icon */}
      <View style={styles.iconContainer}>
        <Ionicons name="tshirt-outline" size={80} color="#4A90E2" />
      </View>

      {/* Title */}
      <ThemedText type="title" style={styles.title}>
        Clothes Drying Status
      </ThemedText>

      {/* Status Card */}
      <View style={styles.statusCard}>
        <View style={styles.statusItem}>
          <Ionicons name="checkmark-circle" size={24} color="#27AE60" />
          <ThemedText style={styles.statusText}>Clothes are currently drying</ThemedText>
        </View>

        <View style={styles.statusItem}>
          <Ionicons name="checkmark-circle" size={24} color="#27AE60" />
          <ThemedText style={styles.statusText}>No rain for the next 2 hours</ThemedText>
        </View>

        <View style={styles.statusItem}>
          <Ionicons name="checkmark-circle" size={24} color="#27AE60" />
          <ThemedText style={styles.statusText}>Humidity: 61%</ThemedText>
        </View>

        <View style={styles.statusItem}>
          <Ionicons name="checkmark-circle" size={24} color="#27AE60" />
          <ThemedText style={styles.statusText}>Recommended: Safe to hang outside</ThemedText>
        </View>
      </View>

      {/* Recommendation Banner */}
      <View style={styles.recommendationBanner}>
        <Ionicons name="sunny" size={28} color="#F39C12" />
        <ThemedText style={styles.bannerText}>Perfect drying conditions!</ThemedText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: '#E8F0FE',
  },
  iconContainer: {
    backgroundColor: '#E3F2FD',
    padding: 30,
    borderRadius: 100,
    marginBottom: 10,
  },
  title: {
    marginTop: 20,
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
  },
  statusCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  statusText: {
    fontSize: 16,
    color: '#2C3E50',
    flex: 1,
  },
  recommendationBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8E1',
    padding: 16,
    borderRadius: 12,
    marginTop: 24,
    gap: 12,
  },
  bannerText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#F39C12',
  },
});
