import { ThemedText } from '@/components/themed-text';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Animated, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.innerContainer}>
        {/* Animated Logo */}
        <Animated.View
          style={[
            styles.logoContainer,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <View style={styles.logoCircle}>
            <Image
              source={require('@/assets/images/cloudrain.jpg')}
              style={styles.cloudLogo}
              contentFit="contain"
            />
          </View>
          <View style={styles.glowCircle} />
        </Animated.View>

        {/* Animated Title */}
        <Animated.View
          style={[
            styles.titleContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <ThemedText type="title" style={styles.titleText}>
            Smart ClothesLine
          </ThemedText>
          <ThemedText style={styles.subtitleText}>
            Automatic Rain Protection System
          </ThemedText>
        </Animated.View>

        {/* Feature Cards */}
        <Animated.View
          style={[
            styles.featuresContainer,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          <View style={styles.featureCard}>
            <View style={styles.featureIcon}>
              <Ionicons name="cloud-outline" size={28} color="#4A90E2" />
            </View>
            <View style={styles.featureContent}>
              <ThemedText style={styles.featureTitle}>Weather Monitoring</ThemedText>
              <ThemedText style={styles.featureDescription}>Real-time rain detection</ThemedText>
            </View>
          </View>

          <View style={styles.featureCard}>
            <View style={[styles.featureIcon, { backgroundColor: '#FFF3E0' }]}>
              <Ionicons name="shield-checkmark" size={28} color="#FF9800" />
            </View>
            <View style={styles.featureContent}>
              <ThemedText style={styles.featureTitle}>Automatic Protection</ThemedText>
              <ThemedText style={styles.featureDescription}>Instant clothes coverage</ThemedText>
            </View>
          </View>

          <View style={styles.featureCard}>
            <View style={[styles.featureIcon, { backgroundColor: '#E8F8F5' }]}>
              <Ionicons name="notifications-outline" size={28} color="#27AE60" />
            </View>
            <View style={styles.featureContent}>
              <ThemedText style={styles.featureTitle}>Smart Alerts</ThemedText>
              <ThemedText style={styles.featureDescription}>Get notified instantly</ThemedText>
            </View>
          </View>
        </Animated.View>

        {/* Animated Start Button */}
        <Animated.View
          style={[
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Link href="/login" asChild>
            <TouchableOpacity style={styles.startButton} activeOpacity={0.8}>
              <ThemedText style={styles.startButtonText}>Get Started</ThemedText>
              <Ionicons name="arrow-forward" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </Link>

          <View style={styles.loginPrompt}>
            <ThemedText style={styles.loginPromptText}>
              Protect your clothes from rain automatically
            </ThemedText>
          </View>
        </Animated.View>

        {/* Footer */}
        <View style={styles.footer}>
          <Ionicons name="leaf-outline" size={18} color="#7F8C8D" />
          <ThemedText style={styles.footerText}>Eco-friendly & Energy Efficient</ThemedText>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F7FA',
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  innerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    maxWidth: 500,
  },
  logoContainer: {
    position: 'relative',
    marginBottom: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 10,
    overflow: 'hidden',
  },
  glowCircle: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#4A90E2',
    opacity: 0.1,
    zIndex: -1,
  },
  cloudLogo: {
    width: 160,
    height: 160,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  titleText: {
    fontSize: 36,
    fontWeight: '800',
    color: '#2C3E50',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitleText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#7F8C8D',
    textAlign: 'center',
    lineHeight: 24,
  },
  featuresContainer: {
    width: '100%',
    marginBottom: 32,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  featureIcon: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 13,
    color: '#7F8C8D',
    fontWeight: '500',
  },
  startButton: {
    flexDirection: 'row',
    backgroundColor: '#4A90E2',
    paddingVertical: 18,
    paddingHorizontal: 48,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginRight: 12,
  },
  loginPrompt: {
    marginTop: 16,
    alignItems: 'center',
  },
  loginPromptText: {
    fontSize: 14,
    color: '#7F8C8D',
    textAlign: 'center',
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 40,
  },
  footerText: {
    fontSize: 13,
    color: '#7F8C8D',
    fontWeight: '500',
    marginLeft: 8,
  },
});