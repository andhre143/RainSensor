import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Feather, Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Linking, StyleSheet, TouchableOpacity, View } from "react-native";

export default function ModalHomeScreen() {

  const handleRainView = () => {
    Linking.openURL("https://www.windy.com/");
  };

  const handleClothesView = () => {
    router.push("/(tabs)/clothes");
  };

  const handleExploreView = () => {
    router.push("/(tabs)/explore");
  };

  const handleSettingsView = () => {
    router.push("/(tabs)/settings");
  };

  const handleHomeView = () => {
    router.push("/(tabs)");
  };

  return (
    <ThemedView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <ThemedText type="title" style={styles.headerTitle}>
          Quick Access
        </ThemedText>
        <ThemedText style={styles.headerSubtitle}>
          Navigate to your favorite features
        </ThemedText>
      </View>

      {/* CARDS */}
      <View style={styles.cardsContainer}>

        {/* Rain Status */}
        <TouchableOpacity style={styles.card} onPress={handleRainView}>
          <View style={[styles.iconContainer, { backgroundColor: "#E3F2FD" }]}>
            <Ionicons name="cloud-outline" size={40} color="#4A90E2" />
          </View>
          <View style={styles.cardContent}>
            <ThemedText style={styles.cardTitle}>Rain Status</ThemedText>
            <ThemedText style={styles.cardSubtitle}>
              Check weather forecast
            </ThemedText>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#4A90E2" />
        </TouchableOpacity>

        {/* Explore */}
        <TouchableOpacity style={styles.card} onPress={handleExploreView}>
          <View style={[styles.iconContainer, { backgroundColor: "#E8F5E9" }]}>
            <Feather name="send" size={40} color="#43A047" />
          </View>
          <View style={styles.cardContent}>
            <ThemedText style={styles.cardTitle}>Explore</ThemedText>
            <ThemedText style={styles.cardSubtitle}>
              Discover useful tools
            </ThemedText>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#43A047" />
        </TouchableOpacity>

        {/* Clothes Status */}
        <TouchableOpacity style={styles.card} onPress={handleClothesView}>
          <View style={[styles.iconContainer, { backgroundColor: "#FFF3E0" }]}>
            <Ionicons name="shirt-outline" size={40} color="#FF9800" />
          </View>
          <View style={styles.cardContent}>
            <ThemedText style={styles.cardTitle}>Clothes Machine Status</ThemedText>
            <ThemedText style={styles.cardSubtitle}>
              Monitor drying conditions
            </ThemedText>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#FF9800" />
        </TouchableOpacity>

        {/* Settings */}
        <TouchableOpacity style={styles.card} onPress={handleSettingsView}>
          <View style={[styles.iconContainer, { backgroundColor: "#F3E5F5" }]}>
            <Ionicons name="settings-outline" size={40} color="#9C27B0" />
          </View>
          <View style={styles.cardContent}>
            <ThemedText style={styles.cardTitle}>Settings</ThemedText>
            <ThemedText style={styles.cardSubtitle}>
              Customize your experience
            </ThemedText>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#9C27B0" />
        </TouchableOpacity>

      </View>

      {/* BOTTOM NAV */}
      <View style={styles.navBar}>

        {/* HOME */}
        <TouchableOpacity style={styles.navItem} onPress={handleHomeView}>
          <Ionicons name="home-outline" size={28} color="#007AFF" />
          <ThemedText style={[styles.navText, { color: "#007AFF" }]}>
            Home
          </ThemedText>
          <View style={styles.activeIndicator} />
        </TouchableOpacity>

        {/* EXPLORE */}
        <TouchableOpacity style={styles.navItem} onPress={handleExploreView}>
          <Feather name="send" size={28} color="#999" />
          <ThemedText style={styles.navText}>Explore</ThemedText>
        </TouchableOpacity>

        {/* CLOTHES */}
        <TouchableOpacity style={styles.navItem} onPress={handleClothesView}>
          <Ionicons name="shirt-outline" size={28} color="#999" />
          <ThemedText style={styles.navText}>Clothes</ThemedText>
        </TouchableOpacity>

        {/* SETTINGS */}
        <TouchableOpacity style={styles.navItem} onPress={handleSettingsView}>
          <Ionicons name="settings-outline" size={28} color="#999" />
          <ThemedText style={styles.navText}>Settings</ThemedText>
        </TouchableOpacity>

      </View>

    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    padding: 20,
  },
  header: {
    marginBottom: 32,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "800",
    color: "#2C3E50",
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#7F8C8D",
    marginTop: 4,
  },
  cardsContainer: {
    flex: 1,
    gap: 16,
  },
  card: {
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  cardSubtitle: {
    fontSize: 14,
    color: "#7F8C8D",
  },

  /* Bottom Navigation */
  navBar: {
    height: 80,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#E5E5E5",
    paddingBottom: 20,
  },

  navItem: {
    alignItems: "center",
    justifyContent: "center",
    width: 70,
  },

  navText: {
    fontSize: 12,
    color: "#999",
    marginTop: 4,
  },

  activeIndicator: {
    width: 40,
    height: 4,
    borderRadius: 50,
    backgroundColor: "#A0A0A0",
    marginTop: 6,
  },
});
