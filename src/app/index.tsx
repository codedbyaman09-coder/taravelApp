
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Pressable,
  StatusBar,
  useWindowDimensions,
  Alert,
} from 'react-native';

export default function WelcomeScreen() {
  const { width, height } = useWindowDimensions();

  return (
    <ImageBackground
      source={require('../../assets/expo.icon/Assets/Le Kerala prendre soin autrement.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar barStyle="light-content" />

      <View style={styles.overlay} />

      <View style={[styles.container, { paddingTop: height * 0.085 }]}>

        {/* BRANDING */}
        <View style={styles.brand}>
          <View style={styles.logo}>
            <Text style={styles.flight}>✈</Text>
            <Text style={styles.pin}>●</Text>
          </View>

          <Text style={styles.brandTitle}>Explore India</Text>

          <Text style={styles.tagline}>
            Discover  •  Plan  •  Travel
          </Text>
        </View>

        {/* BOTTOM CONTENT */}
        <View style={styles.bottomContent}>

          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.75}
            style={[styles.heading, { fontSize: Math.min(width * 0.065, 25) }]}
          >
            Your Next Journey Starts Here
          </Text>

          <Text style={styles.description}>
            Explore amazing destinations, plan trips,
            {'\n'}and create unforgettable memories.
          </Text>

          <Pressable
            style={styles.button}
            onPress={() =>
              Alert.alert('Explore India', 'Welcome to Explore India!')
            }
          >
            <Text style={styles.buttonText}>Get Started</Text>
            <Text style={styles.arrow}>→</Text>
          </Pressable>

          {/* PAGINATION */}
          <View style={styles.pagination}>
            <View style={[styles.dot, styles.activeDot]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>

        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: '#6B4A32',
  },

  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.12)',
  },

  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingBottom: 55,
  },

  brand: {
    alignItems: 'center',
  },

  logo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 85,
    gap: 55,
  },

  flight: {
    fontSize: 43,
    color: '#FFFFFF',
    transform: [{ rotate: '-12deg' }],
  },

  pin: {
    fontSize: 39,
    color: '#FFFFFF',
  },

  brandTitle: {
    fontSize: 42,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
  },

  tagline: {
    fontSize: 22,
    color: '#FFFFFF',
    marginTop: 10,
    textAlign: 'center',
  },

  bottomContent: {
    alignItems: 'center',
    width: '100%',
  },

  heading: {
    color: '#FFFFFF',
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 34,
    width: '100%',
  },

  description: {
    color: '#FFFFFF',
    fontSize: 18,
    lineHeight: 27,
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 48,
  },

  button: {
    width: '100%',
    height: 68,
    borderRadius: 40,
    backgroundColor: '#FF9017',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  buttonText: {
    fontSize: 21,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  arrow: {
    position: 'absolute',
    right: 25,
    color: '#FFFFFF',
    fontSize: 36,
  },

  pagination: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 45,
    alignItems: 'center',
  },

  dot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.55)',
  },

  activeDot: {
    backgroundColor: '#FFFFFF',
  },
});
