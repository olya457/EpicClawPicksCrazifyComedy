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
import { RootStackParamList } from '../navigation/types';
import { gs } from '../theme';

const BG = require('../assets/main_bg_stage.png');
const LOGO = require('../assets/logo.png');
const ICON_INFO = require('../assets/icon_info.png');
const ICON_SETTINGS = require('../assets/icon_settings.png');

type Props = NativeStackScreenProps<RootStackParamList, 'Main'>;

export default function MainScreen({ navigation }: Props) {
  const fade1 = useRef(new Animated.Value(0)).current;
  const fade2 = useRef(new Animated.Value(0)).current;
  const ty1 = useRef(new Animated.Value(10)).current;
  const ty2 = useRef(new Animated.Value(10)).current;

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
  }, [fade1, fade2, ty1, ty2]);

  return (
    <View style={{ flex: 1 }}>
      <ImageBackground source={BG} resizeMode="cover" style={StyleSheet.absoluteFillObject} />

      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.navigate('About')} hitSlop={10}>
          <Image source={ICON_INFO} style={styles.icon} resizeMode="contain" />
        </Pressable>
        <Pressable onPress={() => navigation.navigate('Settings')} hitSlop={10}>
          <Image source={ICON_SETTINGS} style={styles.icon} resizeMode="contain" />
        </Pressable>
      </View>

      <View style={styles.logoWrap}>
        <Image source={LOGO} style={styles.logo} resizeMode="contain" />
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
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: {
    position: 'absolute',
    top: 38,      
    left: 18,
    right: 18,
    height: 44,
    zIndex: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  icon: { width: 40, height: 40 }, 
  logoWrap: {
    alignItems: 'center',
    marginTop: 64,
  },
  logo: { width: 320, height: 240 },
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
