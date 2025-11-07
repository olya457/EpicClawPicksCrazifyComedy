import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Easing, Image } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { gs } from '../theme';

const BG_STAGE = require('../assets/loader_bg_stage.png'); 
const LOGO     = require('../assets/logo.png');           

type Props = NativeStackScreenProps<RootStackParamList, 'Loader'>;

export default function LoaderScreen({ navigation }: Props) {
  const opacity = useRef(new Animated.Value(0)).current; 
  const scale   = useRef(new Animated.Value(0.9)).current; 
  const pulseRef = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 700,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start(() => {

      const pulse = Animated.loop(
        Animated.sequence([
          Animated.timing(scale, {
            toValue: 1.06,
            duration: 700,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.timing(scale, {
            toValue: 1.0,
            duration: 700,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
        ])
      );
      pulseRef.current = pulse;
      pulse.start();
    });

    const t = setTimeout(() => {
      pulseRef.current?.stop();
      navigation.replace('Onboarding');
    }, 3000);

    return () => {
      pulseRef.current?.stop();
      clearTimeout(t);
    };
  }, [navigation, opacity, scale]);

  return (
    <View style={gs.screen}>
      <Image source={BG_STAGE} resizeMode="cover" style={StyleSheet.absoluteFillObject} />

      <View style={styles.center}>
        <Animated.Image
          source={LOGO}
          resizeMode="contain"
          style={[
            styles.logo,
            { opacity, transform: [{ scale }] },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  logo: { width: 260, height: 260 },
});
