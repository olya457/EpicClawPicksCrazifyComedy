import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Easing, ImageBackground, Image } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = { Loader: undefined; Onboarding: undefined };
type Props = NativeStackScreenProps<RootStackParamList, 'Loader'>;

const BG_STAGE = require('../assets/loader_bg_stage.png'); 
const LOGO     = require('../assets/logo.png');           

const gs = {
  screen: { flex: 1, backgroundColor: '#111' }
};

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
    <ImageBackground 
      source={BG_STAGE} 
      resizeMode="cover" 
      style={gs.screen}
    >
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
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  logo: { width: 260, height: 260 },
});