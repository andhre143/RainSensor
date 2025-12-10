import { ThemedText } from '@/components/themed-text';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import api from '../../hooks/http';

export default function HomeScreen() {
  /** -------------------------
   *  ANIMATION
   *  ------------------------- */
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  /** -------------------------
   *  STATES
   *  ------------------------- */
  const [data, setData] = useState({ id_number: '', password: '' });
  const [token, setToken] = useState('');
  const [profile, setProfile] = useState({
    first_name: '',
    last_name: '',
    id_number: '',
    email: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  /** -------------------------
   *  LOGIN + FETCH PROFILE
   *  ------------------------- */
  const onPressLogin = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.post('auth/token/login/', data);
      const authToken = response.data.auth_token;
      setToken(authToken);

      // Automatically fetch full profile after login
      const profileResp = await api.get('auth/users/me/', {
        headers: { Authorization: 'Token ' + authToken },
      });
      setProfile(profileResp.data);
    } catch (err: any) {
      console.error('Login/Profile Error:', err.response?.data || err.message);
      setError(err.response?.data?.non_field_errors?.[0] || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  /** -------------------------
   *  PAGE ANIMATIONS
   *  ------------------------- */
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: false,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: false,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: false,
      }),
    ]).start();
  }, []);

  /** -------------------------
   *  UI RENDER
   *  ------------------------- */
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.innerContainer}>
        {/* LOGO */}
        <Animated.View
          style={[styles.logoContainer, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}
        >
          <View style={styles.logoCircle}>
            <Image
              source={require('../../assets/images/cloudrain.jpg')}
              style={styles.cloudLogo}
              contentFit="contain"
            />
          </View>
        </Animated.View>

        {/* TITLE */}
        <Animated.View
          style={[styles.titleContainer, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}
        >
          <ThemedText type="title" style={styles.titleText}>
            Smart ClothesLine
          </ThemedText>
          <ThemedText style={styles.subtitleText}>
            Automatic Rain Protection System
          </ThemedText>
        </Animated.View>

        {/* LOGIN FORM */}
        <Animated.View
          style={[styles.loginFormContainer, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}
        >
          <View style={styles.inputWrapper}>
            <TextInput
              placeholder="ID Number"
              style={styles.input}
              value={data.id_number}
              onChangeText={(val) => setData({ ...data, id_number: val })}
            />

            <TextInput
              placeholder="Password"
              style={styles.input}
              secureTextEntry
              value={data.password}
              onChangeText={(val) => setData({ ...data, password: val })}
            />

            <TouchableOpacity
              style={styles.startButton}
              onPress={onPressLogin}
              activeOpacity={0.8}
              disabled={loading}
            >
              <ThemedText style={styles.startButtonText}>
                {loading ? 'Logging in...' : 'Login'}
              </ThemedText>
            </TouchableOpacity>

            {/* ERROR DISPLAY */}
            {error ? <Text style={{ color: 'red', marginTop: 10 }}>{error}</Text> : null}
          </View>

          {/* PROFILE DISPLAY */}
          {(profile.first_name || profile.last_name) && (
            <View style={{ marginTop: 16, alignItems: 'center' }}>
              <Text style={styles.profileText}>
                {profile.first_name} {profile.last_name}
              </Text>
              <Text style={styles.profileText}>ID Number: {profile.id_number}</Text>
              <Text style={styles.profileText}>Email: {profile.email}</Text>
            </View>
          )}
        </Animated.View>

        {/* NAVIGATE TO LOGIN PAGE */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <Link href="/login" asChild>
            <TouchableOpacity style={styles.startButton}>
              <ThemedText style={styles.startButtonText}>Get Started</ThemedText>
              <Ionicons name="arrow-forward" size={24} color="#FFF" />
            </TouchableOpacity>
          </Link>
        </Animated.View>
      </View>
    </ScrollView>
  );
}

/** -------------------------
 *  STYLES
 *  ------------------------- */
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
    width: '100%',
    maxWidth: 500,
  },
  logoContainer: {
    marginBottom: 40,
    alignItems: 'center',
  },
  logoCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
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
  },
  subtitleText: {
    fontSize: 16,
    color: '#7F8C8D',
  },
  loginFormContainer: {
    width: '100%',
    marginBottom: 32,
  },
  inputWrapper: {
    width: '100%',
  },
  input: {
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  startButton: {
    backgroundColor: '#4A90E2',
    padding: 16,
    borderRadius: 25,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  startButtonText: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '700',
    marginRight: 12,
  },
  profileText: {
    fontSize: 16,
    marginTop: 4,
    fontWeight: '500',
  },
});
