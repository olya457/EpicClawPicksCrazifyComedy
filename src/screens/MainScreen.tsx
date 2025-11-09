import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  ImageBackground,
  Image,
  Pressable,
  StyleSheet,
  Animated,
  Easing,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
  Main: undefined;
  About: undefined;
  Settings: undefined;
  StartGame: undefined;
  JokeJournal: undefined;
};
type Props = NativeStackScreenProps<RootStackParamList, 'Main'>;

const BG = require('../assets/main_bg_stage.png');
const LOGO = require('../assets/logo.png');
const ICON_INFO = require('../assets/icon_info.png');
const ICON_SETTINGS = require('../assets/icon_settings.png');

const gs = {
  btn: {
    backgroundColor: '#7A4BFF',
    padding: 12,
    borderRadius: 8,
  },

  btnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold' as 'bold', 
  },
};

export default function MainScreen({ navigation }: Props) {
  const fade1 = useRef(new Animated.Value(0)).current;
  const fade2 = useRef(new Animated.Value(0)).current;
  const ty1 = useRef(new Animated.Value(10)).current;
  const ty2 = useRef(new Animated.Value(10)).current;
  const logoScale = useRef(new Animated.Value(1)).current;
  const logoPulseRef = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    Animated.stagger(160, [
      Animated.parallel([
        Animated.timing(fade1, { toValue: 1, duration: 450, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(ty1, { toValue: 0, duration: 450, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(fade2, { toValue: 1, duration: 450, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(ty2, { toValue: 0, duration: 450, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      ]),
    ]).start();

    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(logoScale, {
          toValue: 1.05,
          duration: 1000,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(logoScale, {
          toValue: 1.0,
          duration: 1000,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    );
    logoPulseRef.current = pulse;
    pulse.start();

    return () => {
      logoPulseRef.current?.stop();
    };
  }, [fade1, fade2, ty1, ty2, logoScale]);

  return (
    <ImageBackground source={BG} resizeMode="cover" style={styles.fullScreenBackground}>
      
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.navigate('About')} hitSlop={10} style={styles.iconWrap}>
          <Image source={ICON_INFO} style={styles.icon} resizeMode="contain" />
        </Pressable>
        <Pressable onPress={() => navigation.navigate('Settings')} hitSlop={10} style={styles.iconWrap}>
          <Image source={ICON_SETTINGS} style={styles.icon} resizeMode="contain" />
        </Pressable>
      </View>

      <View style={styles.centerLogoWrap}>
        <Animated.Image 
          source={LOGO} 
          style={[styles.logo, { transform: [{ scale: logoScale }] }]} 
          resizeMode="contain" 
        />
      </View>

      <View style={styles.bottom}>
        <Animated.View style={{ opacity: fade1, transform: [{ translateY: ty1 }] }}>
          <Pressable style={[gs.btn, styles.bigBtn]} onPress={() => navigation.navigate('StartGame')}>
            <Text style={gs.btnText}>Start Game</Text>
          </Pressable>
        </Animated.View>

        <Animated.View style={{ opacity: fade2, transform: [{ translateY: ty2 }] }}>
          <Pressable style={[gs.btn, styles.bigBtn]} onPress={() => navigation.navigate('JokeJournal')}>
            <Text style={gs.btnText}>Joke Journal</Text>
          </Pressable>
        </Animated.View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  fullScreenBackground: {
    flex: 1,
  },
  topBar: {
    position: 'absolute',
    top: 38,      
    left: 18,
    right: 18,
    height: 90,
    zIndex: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  iconWrap: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#6897F3FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: { 
    width: 36, 
    height: 36, 
  }, 
  centerLogoWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: { 
    width: 320, 
    height: 240, 
  },
  bottom: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 32,
    gap: 16,
  },
  bigBtn: {
    height: 54,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
});