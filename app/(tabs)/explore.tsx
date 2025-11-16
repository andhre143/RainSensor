import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useEffect, useRef, useState } from 'react';
import { Animated, Linking, StyleSheet, TouchableOpacity, View } from 'react-native';

import { ExternalLink } from '@/components/external-link';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Collapsible } from '@/components/ui/collapsible';
import { Fonts } from '@/constants/theme';

export default function TabTwoScreen() {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleEmailPress = (email: string) => {
    Linking.openURL(`mailto:${email}`);
  };

  const handlePhonePress = (phone: string) => {
    Linking.openURL(`tel:${phone}`);
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#F5F7FA', dark: '#353636' }}
      headerImage={
        <View style={styles.headerImageContainer}>
          <Animated.View style={[styles.headerLogoWrapper, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
            <View style={styles.logoBackground}>
              <Image
                source={require('@/assets/images/cloudrain.jpg')}
                style={styles.cloudLogo}
                contentFit="contain"
              />
            </View>
          </Animated.View>
        </View>
      }
    >
      <ThemedView style={styles.contentContainer}>
        {/* Header Section */}
        <Animated.View style={[styles.titleContainer, { opacity: fadeAnim }]}>
          <View style={styles.titleIconContainer}>
            <Ionicons name="compass" size={32} color="#FFFFFF" />
          </View>
          <ThemedText type="title" style={styles.mainTitle}>
            Explore
          </ThemedText>
        </Animated.View>

        {/* Welcome Card with Gradient */}
        <Animated.View style={[{ opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
          <View style={styles.welcomeCard}>
            <View style={styles.welcomeGradient} />
            <View style={styles.welcomeIconWrapper}>
              <Ionicons name="information-circle" size={32} color="#4A90E2" />
            </View>
            <View style={styles.welcomeTextContainer}>
              <ThemedText style={styles.welcomeTitle}>Rain Sensor Information</ThemedText>
              <ThemedText style={styles.welcomeSubtitle}>Get in touch with our team anytime</ThemedText>
            </View>
            <Ionicons name="sparkles" size={24} color="#FFD700" />
          </View>
        </Animated.View>

        {/* Quick Stats Cards */}
        <Animated.View style={[styles.statsContainer, { opacity: fadeAnim }]}>
          <View style={styles.statCard}>
            <Ionicons name="people" size={28} color="#4A90E2" />
            <ThemedText style={styles.statNumber}>5</ThemedText>
            <ThemedText style={styles.statLabel}>Team Members</ThemedText>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="mail" size={28} color="#27AE60" />
            <ThemedText style={styles.statNumber}>2</ThemedText>
            <ThemedText style={styles.statLabel}>Contact Ways</ThemedText>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="time" size={28} color="#FF9800" />
            <ThemedText style={styles.statNumber}>24/7</ThemedText>
            <ThemedText style={styles.statLabel}>Available</ThemedText>
          </View>
        </Animated.View>

        {/* Email Section */}
        <Collapsible title="📧 Email Us">
          <View style={styles.collapsibleContent}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIconBadge}>
                <Ionicons name="mail" size={20} color="#4A90E2" />
              </View>
              <ThemedText style={styles.sectionDescription}>
                Send us an email for inquiries and support
              </ThemedText>
            </View>
            
            <TouchableOpacity 
              style={[styles.contactCard, styles.emailCard]}
              onPress={() => handleEmailPress('Javesumatra2@gmail.com')}
              activeOpacity={0.7}
            >
              <View style={styles.contactIconContainer}>
                <Ionicons name="mail" size={24} color="#4A90E2" />
              </View>
              <View style={styles.contactInfo}>
                <View style={styles.contactLabelRow}>
                  <ThemedText style={styles.contactLabel}>Primary Email</ThemedText>
                  <View style={styles.primaryBadge}>
                    <ThemedText style={styles.primaryBadgeText}>Main</ThemedText>
                  </View>
                </View>
                <ThemedText style={styles.contactValue}>Javesumatra2@gmail.com</ThemedText>
              </View>
              <View style={styles.arrowCircle}>
                <Ionicons name="arrow-forward" size={18} color="#4A90E2" />
              </View>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.contactCard, styles.emailCard]}
              onPress={() => handleEmailPress('Rheanbalabat@gmail.com')}
              activeOpacity={0.7}
            >
              <View style={styles.contactIconContainer}>
                <Ionicons name="mail-outline" size={24} color="#4A90E2" />
              </View>
              <View style={styles.contactInfo}>
                <ThemedText style={styles.contactLabel}>Secondary Email</ThemedText>
                <ThemedText style={styles.contactValue}>Rheanbalabat@gmail.com</ThemedText>
              </View>
              <View style={styles.arrowCircle}>
                <Ionicons name="arrow-forward" size={18} color="#4A90E2" />
              </View>
            </TouchableOpacity>

            <ExternalLink href="https://docs.expo.dev/router/introduction">
              <View style={styles.learnMoreButton}>
                <Ionicons name="book" size={18} color="#4A90E2" />
                <ThemedText type="link" style={styles.learnMoreText}>Learn more about our project</ThemedText>
                <Ionicons name="arrow-forward" size={16} color="#4A90E2" />
              </View>
            </ExternalLink>
          </View>
        </Collapsible>

        {/* Phone Section */}
        <Collapsible title="📱 Call Us">
          <View style={styles.collapsibleContent}>
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionIconBadge, { backgroundColor: '#E8F8F5' }]}>
                <Ionicons name="call" size={20} color="#27AE60" />
              </View>
              <ThemedText style={styles.sectionDescription}>
                Reach us directly via phone call
              </ThemedText>
            </View>

            <TouchableOpacity 
              style={[styles.contactCard, styles.phoneCard]}
              onPress={() => handlePhonePress('09461099339')}
              activeOpacity={0.7}
            >
              <View style={[styles.contactIconContainer, { backgroundColor: '#E8F8F5' }]}>
                <Ionicons name="call" size={24} color="#27AE60" />
              </View>
              <View style={styles.contactInfo}>
                <View style={styles.contactLabelRow}>
                  <ThemedText style={styles.contactLabel}>Primary Contact</ThemedText>
                  <View style={[styles.primaryBadge, { backgroundColor: '#E8F8F5' }]}>
                    <ThemedText style={[styles.primaryBadgeText, { color: '#27AE60' }]}>Main</ThemedText>
                  </View>
                </View>
                <ThemedText style={styles.contactValue}>09461099339</ThemedText>
                <ThemedText style={styles.contactHint}>Tap to call directly</ThemedText>
              </View>
              <View style={[styles.arrowCircle, { backgroundColor: '#E8F8F5' }]}>
                <Ionicons name="arrow-forward" size={18} color="#27AE60" />
              </View>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.contactCard, styles.phoneCard]}
              onPress={() => handlePhonePress('09458712598')}
              activeOpacity={0.7}
            >
              <View style={[styles.contactIconContainer, { backgroundColor: '#E8F8F5' }]}>
                <Ionicons name="call-outline" size={24} color="#27AE60" />
              </View>
              <View style={styles.contactInfo}>
                <ThemedText style={styles.contactLabel}>Secondary Contact</ThemedText>
                <ThemedText style={styles.contactValue}>09458712598</ThemedText>
                <ThemedText style={styles.contactHint}>Alternative number</ThemedText>
              </View>
              <View style={[styles.arrowCircle, { backgroundColor: '#E8F8F5' }]}>
                <Ionicons name="arrow-forward" size={18} color="#27AE60" />
              </View>
            </TouchableOpacity>
          </View>
        </Collapsible>

        {/* Images Section */}
        <Collapsible title="🖼️ Gallery">
          <View style={styles.collapsibleContent}>
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionIconBadge, { backgroundColor: '#FFF3E0' }]}>
                <Ionicons name="images" size={20} color="#FF9800" />
              </View>
              <ThemedText style={styles.sectionDescription}>
                Project images and documentation
              </ThemedText>
            </View>

            <View style={styles.imageCard}>
              <View style={styles.imageWrapper}>
                <Image
                  source={require('@/assets/images/cloudrain.jpg')}
                  style={styles.galleryImage}
                  contentFit="contain"
                />
                <View style={styles.imageBadge}>
                  <Ionicons name="camera" size={16} color="#FFFFFF" />
                  <ThemedText style={styles.imageBadgeText}>Featured</ThemedText>
                </View>
              </View>
              <View style={styles.imageCaptionContainer}>
                <ThemedText style={styles.imageCaption}>Rain Sensor System</ThemedText>
                <ThemedText style={styles.imageSubcaption}>Our innovative solution</ThemedText>
              </View>
            </View>

            <ExternalLink href="https://reactnative.dev/docs/images">
              <View style={styles.learnMoreButton}>
                <Ionicons name="images" size={18} color="#FF9800" />
                <ThemedText type="link" style={styles.learnMoreText}>View more images</ThemedText>
                <Ionicons name="arrow-forward" size={16} color="#FF9800" />
              </View>
            </ExternalLink>
          </View>
        </Collapsible>

        {/* Developers Section */}
        <Collapsible title="👥 Development Team">
          <View style={styles.collapsibleContent}>
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionIconBadge, { backgroundColor: '#F3E5F5' }]}>
                <Ionicons name="people" size={20} color="#9C27B0" />
              </View>
              <ThemedText style={styles.sectionDescription}>
                Meet the talented team behind this project
              </ThemedText>
            </View>

            <View style={styles.developersGrid}>
              <View style={[styles.developerCard, styles.leadDeveloperCard]}>
                <View style={styles.developerBadge}>
                  <Ionicons name="star" size={12} color="#FFD700" />
                  <ThemedText style={styles.developerBadgeText}>Lead</ThemedText>
                </View>
                <View style={[styles.developerIcon, styles.leadDeveloperIcon]}>
                  <Ionicons name="person" size={32} color="#FFFFFF" />
                </View>
                <ThemedText style={styles.developerName}>Jave Sumatra</ThemedText>
                <ThemedText style={styles.developerRole}>Lead Developer</ThemedText>
                <View style={styles.developerSkills}>
                  <View style={styles.skillBadge}>
                    <Ionicons name="code-slash" size={12} color="#4A90E2" />
                  </View>
                  <View style={styles.skillBadge}>
                    <Ionicons name="build" size={12} color="#4A90E2" />
                  </View>
                </View>
              </View>

              {[
                { name: 'Rhean Balabat', icon: 'hardware-chip' },
                { name: 'Frederick Jampas', icon: 'code-working' },
                { name: 'Carl Patrick Alburo', icon: 'construct' },
                { name: 'Emilio Martinez', icon: 'flask' },
              ].map((dev, index) => (
                <View key={index} style={styles.developerCard}>
                  <View style={styles.developerIcon}>
                    <Ionicons name="person" size={28} color="#4A90E2" />
                  </View>
                  <ThemedText style={styles.developerName}>{dev.name}</ThemedText>
                  <ThemedText style={styles.developerRole}>Developer</ThemedText>
                  <View style={styles.developerSkills}>
                    <View style={styles.skillBadge}>
                      <Ionicons name={dev.icon as any} size={12} color="#7F8C8D" />
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </Collapsible>

        {/* Contact CTA Card */}
        <View style={styles.ctaCard}>
          <View style={styles.ctaGradient} />
          <Ionicons name="chatbubbles" size={32} color="#4A90E2" />
          <ThemedText style={styles.ctaTitle}>Need Help?</ThemedText>
          <ThemedText style={styles.ctaSubtitle}>
            We're here to assist you with any questions
          </ThemedText>
          <TouchableOpacity 
            style={styles.ctaButton}
            onPress={() => handleEmailPress('Javesumatra2@gmail.com')}
          >
            <ThemedText style={styles.ctaButtonText}>Contact Support</ThemedText>
            <Ionicons name="send" size={18} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.footerDivider} />
          <View style={styles.footerContent}>
            <Ionicons name="shield-checkmark" size={20} color="#27AE60" />
            <View style={styles.footerTextContainer}>
              <ThemedText style={styles.footerTitle}>Secure & Confidential</ThemedText>
              <ThemedText style={styles.footerText}>
                All information is kept private and secure
              </ThemedText>
            </View>
          </View>
        </View>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImageContainer: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F7FA',
  },
  headerLogoWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoBackground: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  cloudLogo: {
    width: 120,
    height: 120,
  },
  contentContainer: {
    paddingBottom: 40,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  titleIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#4A90E2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  mainTitle: {
    fontFamily: Fonts.rounded,
    fontSize: 32,
    fontWeight: '800',
  },
  welcomeCard: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
    overflow: 'hidden',
  },
  welcomeGradient: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 150,
    height: 150,
    backgroundColor: '#E3F2FD',
    opacity: 0.5,
    borderRadius: 75,
    transform: [{ translateX: 50 }, { translateY: -50 }],
  },
  welcomeIconWrapper: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  welcomeTextContainer: {
    flex: 1,
  },
  welcomeTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 6,
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: '#7F8C8D',
    fontWeight: '500',
  },
  statsContainer: {
    flexDirection: 'row',
    marginBottom: 24,
    marginLeft: -6,
    marginRight: -6,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 6,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: '#2C3E50',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: '#7F8C8D',
    fontWeight: '600',
    textAlign: 'center',
  },
  collapsibleContent: {
    paddingTop: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionIconBadge: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  sectionDescription: {
    flex: 1,
    fontSize: 14,
    color: '#7F8C8D',
    fontWeight: '500',
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 18,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E8ECEF',
  },
  emailCard: {
    borderLeftWidth: 3,
    borderLeftColor: '#4A90E2',
  },
  phoneCard: {
    borderLeftWidth: 3,
    borderLeftColor: '#27AE60',
  },
  contactIconContainer: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  contactInfo: {
    flex: 1,
  },
  contactLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  contactLabel: {
    fontSize: 12,
    color: '#7F8C8D',
    fontWeight: '600',
    marginRight: 8,
  },
  primaryBadge: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  primaryBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#4A90E2',
  },
  contactValue: {
    fontSize: 15,
    color: '#2C3E50',
    fontWeight: '700',
    marginBottom: 2,
  },
  contactHint: {
    fontSize: 11,
    color: '#95A5A6',
    fontWeight: '500',
  },
  arrowCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  learnMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 14,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#E8ECEF',
  },
  learnMoreText: {
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 8,
    marginRight: 8,
  },
  imageCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E8ECEF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  imageWrapper: {
    position: 'relative',
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#F8F9FA',
    marginBottom: 12,
  },
  galleryImage: {
    width: '100%',
    height: 200,
  },
  imageBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignItems: 'center',
  },
  imageBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
    marginLeft: 6,
  },
  imageCaptionContainer: {
    alignItems: 'center',
  },
  imageCaption: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 4,
  },
  imageSubcaption: {
    fontSize: 13,
    color: '#7F8C8D',
    fontWeight: '500',
  },
  developersGrid: {
    marginBottom: 12,
  },
  developerCard: {
    backgroundColor: '#F8F9FA',
    borderRadius: 18,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8ECEF',
    marginBottom: 12,
    position: 'relative',
  },
  leadDeveloperCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#4A90E2',
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  developerBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    backgroundColor: '#FFF9E6',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignItems: 'center',
  },
  developerBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#F39C12',
    marginLeft: 4,
  },
  developerIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  leadDeveloperIcon: {
    backgroundColor: '#4A90E2',
  },
  developerName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 4,
    textAlign: 'center',
  },
  developerRole: {
    fontSize: 13,
    color: '#7F8C8D',
    fontWeight: '600',
    marginBottom: 10,
  },
  developerSkills: {
    flexDirection: 'row',
    marginTop: 4,
  },
  skillBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
  },
  ctaCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 28,
    marginTop: 12,
    marginBottom: 24,
    alignItems: 'center',
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
    position: 'relative',
    overflow: 'hidden',
  },
  ctaGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    backgroundColor: '#E3F2FD',
    opacity: 0.4,
  },
  ctaTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#2C3E50',
    marginTop: 16,
    marginBottom: 8,
  },
  ctaSubtitle: {
    fontSize: 15,
    color: '#7F8C8D',
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 20,
  },
  ctaButton: {
    flexDirection: 'row',
    backgroundColor: '#4A90E2',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 25,
    alignItems: 'center',
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  ctaButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginRight: 8,
  },
  footer: {
    marginTop: 24,
  },
  footerDivider: {
    height: 1,
    backgroundColor: '#E8ECEF',
    marginBottom: 20,
  },
  footerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 16,
    padding: 18,
  },
  footerTextContainer: {
    flex: 1,
    marginLeft: 14,
  },
  footerTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 4,
  },
  footerText: {
    fontSize: 13,
    color: '#7F8C8D',
    fontWeight: '500',
  },
});