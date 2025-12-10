import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Alert, StyleSheet, TouchableOpacity, View } from "react-native";

export default function ClothesControlScreen() {
  const [systemOn, setSystemOn] = useState(false);
  const [position, setPosition] = useState("Extended");
  const [rotation, setRotation] = useState("Idle");

  const handleSystemToggle = () => {
    setSystemOn(!systemOn);
    Alert.alert("System", systemOn ? "System turned OFF" : "System turned ON");
  };

  const handleRetract = () => {
    if (!systemOn) return Alert.alert("Error", "Turn ON the system first");
    setPosition("Retracted");
    Alert.alert("Clothesline", "Clothesline retracted");
  };

  const handleExtend = () => {
    if (!systemOn) return Alert.alert("Error", "Turn ON the system first");
    setPosition("Extended");
    Alert.alert("Clothesline", "Clothesline extended");
  };

  const handleRotateLeft = () => {
    if (!systemOn) return Alert.alert("Error", "Turn ON the system first");
    setRotation("Rotating Left");
  };

  const handleRotateRight = () => {
    if (!systemOn) return Alert.alert("Error", "Turn ON the system first");
    setRotation("Rotating Right");
  };

  const handleStopRotation = () => {
    if (!systemOn) return Alert.alert("Error", "Turn ON the system first");
    setRotation("Idle");
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Clothesline Manual Control
      </ThemedText>

      {/* SYSTEM STATUS */}
      <View style={styles.statusCard}>
        <Ionicons
          name={systemOn ? "power" : "power-outline"}
          size={40}
          color={systemOn ? "#27AE60" : "#E74C3C"}
        />
        <ThemedText style={styles.statusText}>
          System: {systemOn ? "ON" : "OFF"}
        </ThemedText>
        <TouchableOpacity
          style={[
            styles.toggleButton,
            { backgroundColor: systemOn ? "#E74C3C" : "#27AE60" },
          ]}
          onPress={handleSystemToggle}
        >
          <ThemedText style={styles.buttonText}>
            {systemOn ? "Turn OFF" : "Turn ON"}
          </ThemedText>
        </TouchableOpacity>
      </View>

      {/* RETRACTION CONTROL */}
      <View style={styles.controlCard}>
        <ThemedText style={styles.cardTitle}>Clothesline Position</ThemedText>
        <ThemedText style={styles.valueText}>{position}</ThemedText>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.actionButton} onPress={handleExtend}>
            <Ionicons name="arrow-up" size={24} color="#fff" />
            <ThemedText style={styles.buttonText}>Extend</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} onPress={handleRetract}>
            <Ionicons name="arrow-down" size={24} color="#fff" />
            <ThemedText style={styles.buttonText}>Retract</ThemedText>
          </TouchableOpacity>
        </View>
      </View>

      {/* ROTATION CONTROL */}
      <View style={styles.controlCard}>
        <ThemedText style={styles.cardTitle}>Rotate Clothesline</ThemedText>
        <ThemedText style={styles.valueText}>{rotation}</ThemedText>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleRotateLeft}
          >
            <Ionicons name="arrow-back-circle" size={24} color="#fff" />
            <ThemedText style={styles.buttonText}>Left</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleRotateRight}
          >
            <Ionicons name="arrow-forward-circle" size={24} color="#fff" />
            <ThemedText style={styles.buttonText}>Right</ThemedText>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.stopButton} onPress={handleStopRotation}>
          <Ionicons name="pause-circle" size={24} color="#fff" />
          <ThemedText style={styles.buttonText}>Stop</ThemedText>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 60,
    backgroundColor: "#F5F7FA",
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 20,
    color: "#2C3E50",
  },

  statusCard: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 22,
    borderRadius: 20,
    marginBottom: 24,
    elevation: 5,
  },
  statusText: {
    fontSize: 18,
    marginTop: 10,
    marginBottom: 14,
    fontWeight: "700",
    color: "#34495E",
  },
  toggleButton: {
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 12,
  },

  controlCard: {
    backgroundColor: "#FFFFFF",
    padding: 22,
    borderRadius: 20,
    marginBottom: 24,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 6,
    color: "#2C3E50",
  },
  valueText: {
    fontSize: 16,
    color: "#7F8C8D",
    marginBottom: 16,
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },

  actionButton: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#4A90E2",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  stopButton: {
    marginTop: 14,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#E67E22",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
  },
});
