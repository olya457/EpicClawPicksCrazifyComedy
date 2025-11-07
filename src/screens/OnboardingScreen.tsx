import React, { useMemo, useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ImageBackground,
  FlatList,
  Pressable,
  StyleSheet,
  Dimensions,
  Animated,
  Easing,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { gs, Colors } from '../theme';

const BG = require('../assets/onb_bg_stage_purple.png');
const GIRL_1 = require('../assets/onb_girl_1.png');
const GIRL_2 = require('../assets/onb_girl_2.png');
const GIRL_3 = require('../assets/onb_girl_3.png');

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

type Slide = {
  key: string;
  image: any;
  title: string;
  text: string;
  cta?: string;
};

const { width } = Dimensions.get('window');
const OFFSET = 20;

export default function OnboardingScreen({ navigation }: Props) {
  const slides: Slide[] = useMemo(
    () => [
      {
        key: 's1',
        image: GIRL_1,
        title: 'Welcome to the Show 🎤',
        text:
          'Step into the spotlight with your friends and turn any moment into a comedy night. Miss Zing is here to guide you, the claw is ready, and the crowd’s waiting for laughs.',
      },
      {
        key: 's2',
        image: GIRL_2,
        title: 'How It Works 🎭',
        text:
          'Each player takes a turn as the comedian. Tap the glowing claw to draw a random Comedy Card, perform your bit, let friends rate it, then pass the mic and keep the laughter rolling.',
      },
      {
        key: 's3',
        image: GIRL_3,
        title: 'Save Your Jokes 💡',
        text:
          'Keep your best ideas and funniest lines safe in your personal Joke Journal. Draft punchlines, collect quotes, and build your own stash of comedy gold.',
        cta: 'Start the Show',
      },
    ],
    []
  );

  const listRef = useRef<FlatList<Slide>>(null);
  const [index, setIndex] = useState(0);
  const appear = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(appear, {
      toValue: 1,
      duration: 450,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [appear]);

  const translateY = appear.interpolate({ inputRange: [0, 1], outputRange: [12, 0] });

  const goNext = () => {
    if (index < slides.length - 1) {
      const next = index + 1;
      listRef.current?.scrollToIndex({ index: next, animated: true });
      setIndex(next);
    } else {
      navigation.replace('Main');
    }
  };

  const skip = () => navigation.replace('Main');

  const CTAtext = index === slides.length - 1 ? slides[index].cta ?? 'Start' : 'Next';

  return (
    <ImageBackground source={BG} resizeMode="cover" style={styles.bg}>
      <Animated.View style={[styles.contentWrap, { opacity: appear, transform: [{ translateY }] }]}>
        <View style={[styles.topBar, { top: 14 + OFFSET }]}>
          <Pressable onPress={skip} hitSlop={10}>
            <Text style={styles.skip}>Skip</Text>
          </Pressable>
        </View>

        <FlatList
          ref={listRef}
          data={slides}
          keyExtractor={(s) => s.key}
          horizontal
          pagingEnabled
          scrollEnabled={false}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={{ width, paddingHorizontal: 20, alignItems: 'center' }}>
              <View style={{ height: 26 }} />
              <Image source={item.image} style={styles.hero} resizeMode="contain" />
              <View style={styles.card}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardText}>{item.text}</Text>
                <View style={styles.dotsRow}>
                  {slides.map((_, i) => (
                    <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
                  ))}
                </View>
                <Pressable style={[gs.btn, { marginTop: 10 }]} onPress={goNext}>
                  <Text style={gs.btnText}>{CTAtext}</Text>
                </Pressable>
              </View>
            </View>
          )}
        />
      </Animated.View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: Colors.bg },
  contentWrap: { flex: 1, marginTop: OFFSET },
  topBar: {
    position: 'absolute',
    left: 18,
    right: 18,
    zIndex: 10,
    height: 44,
    justifyContent: 'center',
  },
  skip: { color: '#FFFFFF', opacity: 0.8, fontSize: 16, fontWeight: '600' },
  hero: { width: width * 0.86, height: width * 1.1 },
  card: {
    width: '100%',
    backgroundColor: '#271C5AE6',
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 18,
    marginTop: -8,
  },
  cardTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: '800', marginBottom: 8 },
  cardText: { color: '#E8E3FF', fontSize: 14.5, lineHeight: 20 },
  dotsRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 14, marginBottom: 6, gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 8, backgroundColor: '#ffffff33' },
  dotActive: { backgroundColor: '#ffffff', width: 16 },
});
