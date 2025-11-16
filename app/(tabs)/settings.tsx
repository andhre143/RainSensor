import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Alert, StyleSheet, Switch, TouchableOpacity, View } from "react-native";

export default function SettingsScreen() {
  const [autoRainSensor, setAutoRainSensor] = useState(true);
  const [manualMode, setManualMode] = useState(false);

  const handleUpdateSettings = () => {
    Alert.alert("Settings Updated", 
      `Automatic Rain Sensor: ${autoRainSensor ? "ON" : "OFF"}\nManual Mode: ${manualMode ? "ON" : "OFF"}`
    );
    // Here you can save settings to your backend or AsyncStorage
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.headerSection}>
        <View style={styles.iconContainer}>
          <Ionicons name="settings" size={40} color="#FFFFFF" />
        </View>
        <ThemedText type="title" style={styles.header}>Settings</ThemedText>
        <ThemedText style={styles.subtitle}>Customize your preferences</ThemedText>
      </View>

      <View style={styles.settingsCard}>
        <ThemedText style={styles.sectionTitle}>Rain Sensor Controls</ThemedText>

        {/* Automatic Rain Sensor Toggle */}
        <View style={styles.settingRow}>
          <View style={[styles.settingIconContainer, { backgroundColor: '#E3F2FD' }]}>
            <Ionicons name="cloud-outline" size={28} color="#4A90E2" />
          </View>
          <View style={styles.settingContent}>
            <ThemedText style={styles.settingText}>Automatic Rain Sensor</ThemedText>
            <ThemedText style={styles.settingDescription}>
              Detects rain automatically
            </ThemedText>
          </View>
          <Switch
            value={autoRainSensor}
            onValueChange={(value) => setAutoRainSensor(value)}
            trackColor={{ false: '#D1D5DB', true: '#93C5FD' }}
            thumbColor={autoRainSensor ? '#4A90E2' : '#F3F4F6'}
            ios_backgroundColor="#D1D5DB"
          />
        </View>

        {/* Manual Mode Toggle */}
        <View style={[styles.settingRow, { marginTop: 16 }]}>
          <View style={[styles.settingIconContainer, { backgroundColor: '#FFF3E0' }]}>
            <Ionicons name="hand-left-outline" size={28} color="#FF9800" />
          </View>
          <View style={styles.settingContent}>
            <ThemedText style={styles.settingText}>Manual Mode</ThemedText>
            <ThemedText style={styles.settingDescription}>
              Control settings manually
            </ThemedText>
          </View>
          <Switch
            value={manualMode}
            onValueChange={(value) => setManualMode(value)}
            trackColor={{ false: '#D1D5DB', true: '#FFCC80' }}
            thumbColor={manualMode ? '#FF9800' : '#F3F4F6'}
            ios_backgroundColor="#D1D5DB"
          />
        </View>
      </View>

      {/* Status Indicator */}
      <View style={styles.statusCard}>
        <View style={styles.statusIndicator}>
          <View style={[styles.statusDot, { backgroundColor: autoRainSensor ? '#27AE60' : '#95A5A6' }]} />
          <ThemedText style={styles.statusText}>
            {autoRainSensor ? 'Sensor Active' : 'Sensor Inactive'}
          </ThemedText>
        </View>
        {manualMode && (
          <View style={styles.manualBadge}>
            <Ionicons name="construct" size={16} color="#FF9800" />
            <ThemedText style={styles.manualBadgeText}>Manual Control</ThemedText>
          </View>
        )}
      </View>

      {/* Update Settings Button */}
      <TouchableOpacity 
        style={styles.updateButton} 
        onPress={handleUpdateSettings}
        activeOpacity={0.8}
      >
        <Ionicons name="checkmark-circle" size={24} color="#FFFFFF" />
        <ThemedText style={styles.updateButtonText}>Save Settings</ThemedText>
      </TouchableOpacity>

      {/* Info Card */}
      <View style={styles.infoCard}>
        <Ionicons name="information-circle" size={20} color="#4A90E2" />
        <ThemedText style={styles.infoText}>
          Changes will take effect immediately after saving
        </ThemedText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  iconContainer: {
    backgroundColor: '#4A90E2',
    width: 80,
    height: 80,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  header: {
    fontSize: 32,
    fontWeight: "800",
    marginBottom: 8,
    color: '#2C3E50',
  },
  subtitle: {
    fontSize: 16,
    color: '#7F8C8D',
    fontWeight: '500',
  },
  settingsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ECF0F1',
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F9FA",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E8ECEF',
  },
  settingIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  settingContent: {
    flex: 1,
  },
  settingText: {
    fontSize: 17,
    fontWeight: "600",
    color: "#2C3E50",
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 13,
    color: "#7F8C8D",
    fontWeight: '500',
  },
  statusCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  statusText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2C3E50',
  },
  manualBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3E0',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    alignSelf: 'flex-start',
    gap: 6,
    marginTop: 4,
  },
  manualBadgeText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FF9800',
  },
  updateButton: {
    backgroundColor: "#4A90E2",
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderRadius: 20,
    marginBottom: 16,
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
    gap: 10,
  },
  updateButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBF4FF',
    padding: 14,
    borderRadius: 14,
    gap: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#4A90E2',
  },
  infoText: {
    fontSize: 14,
    color: '#4A6FA5',
    fontWeight: '500',
    flex: 1,
  },
});