import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ImageBackground,
  StyleSheet,
  Dimensions,
  FlatList,
  Pressable,
  ScrollView,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';

const BG = require('../assets/onb_bg_stage_purple.png');
const GIRL = require('../assets/onb_girl_1.png');
const ICON_BACK = require('../assets/icon_back.png');

const IMG_FIASCOS = require('../assets/Fiascos.png');
const IMG_ZINGERS = require('../assets/Zingers.png');
const IMG_RELAY = require('../assets/Relay.png');
const IMG_ABSURDITIES = require('../assets/Absurdities.png');
const IMG_PITCH = require('../assets/Pitch.png');

type Section = { key: string; title: string; body: string; img: any };

const SECTIONS: Section[] = [
  {
    key: 'fiascos',
    title: 'Storytime Fiascos 🎭',
    body:
      'Big, messy, gloriously human stories. You grab a real-life situation and spin it into a tiny epic: rising tension, awkward turns, and a cheeky twist that lands like a drum hit. It’s all about rhythm, callbacks, and letting everyday chaos become legend.',
    img: IMG_FIASCOS,
  },
  {
    key: 'zingers',
    title: 'One-Liner Zingers ⚡',
    body:
      'Short, sharp, and snackable. You fire quick punches—puns, misdirections, and sarcastic “truths” that sting just enough to spark a grin. Keep it tight, pause for effect, and let the silence do half the work.',
    img: IMG_ZINGERS,
  },
  {
    key: 'relay',
    title: 'Roast Relay (Nice Edition) 🔥🧊',
    body:
      'Playful heat without the hurt. You roast trends, objects, and moments—then cool it with a wink or a compliment. Tease the idea, not the person, like a sportscaster calling a beautiful disaster.',
    img: IMG_RELAY,
  },
  {
    key: 'abs',
    title: 'What-If Absurdities 🛸',
    body:
      'Welcome to the alternate timeline where your toaster leads a revolution and socks write memoirs. Speak with overconfident “logic”, pitch fake laws, and treat nonsense like science. The straighter your face, the bigger the laugh.',
    img: IMG_ABSURDITIES,
  },
  {
    key: 'pitch',
    title: 'Parody Pitch 🎬',
    body:
      'Trailers, ads, tutorials—turned inside out. Sell ridiculous products, hype boring chores like blockbusters, or teach simple tasks with epic seriousness. Big voice, bigger metaphors, and a catchy ending tag.',
    img: IMG_PITCH,
  },
];

export default function AboutScreen({ navigation }: any) {
  const { width } = Dimensions.get('window');
  const [index, setIndex] = useState(0);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const i = Math.round(e.nativeEvent.contentOffset.x / width);
    if (i !== index) setIndex(i);
  };

  return (
    <ImageBackground source={BG} resizeMode="cover" style={StyleSheet.absoluteFillObject}>
      <FlatList
        data={SECTIONS}
        keyExtractor={it => it.key}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        decelerationRate="fast"
        renderItem={({ item }) => (
          <ScrollView style={{ width }} contentContainerStyle={styles.pageWrap}>
            <View style={styles.topRow}>
              <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={styles.iconWrap}>
                <Image source={ICON_BACK} style={styles.icon} />
              </Pressable>

              <View style={styles.centerWrap} pointerEvents="none">
                <View style={styles.headerCapsule}>
                  <Text style={styles.headerTitle}>About</Text>
                </View>
              </View>

              <View style={styles.spacer} />
            </View>
            <Image source={GIRL} style={styles.girl} resizeMode="contain" />
            <View style={styles.textCardOverlap}>
              <Text style={styles.introText}>
                Welcome to the comedy arena—Miss Zing on the mic and the spotlight on you. Pick your crew, set how many rounds
                you’ll play, and choose how long each set lasts. No pressure, just laughs
              </Text>
            </View>
            <Image source={item.img} style={styles.categoryImage} resizeMode="cover" />
            <View style={styles.textCard}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.body}>{item.body}</Text>
            </View>

            <View style={styles.dots}>
              {SECTIONS.map((_, i) => (
                <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
              ))}
            </View>
          </ScrollView>
        )}
      />
    </ImageBackground>
  );
}

const LIGHT_VIOLET = '#6897f3ff';

const styles = StyleSheet.create({
  pageWrap: { paddingHorizontal: 20, paddingBottom: 28 },
  topRow: {
    paddingTop: 56,
    height: 108,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  spacer: {
    width: 50, 
    height: 50
  },
  centerWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 58,
    alignItems: 'center',
  },
  headerCapsule: {
    minWidth: 200,
    paddingHorizontal: 20,
    height: 44,
    borderRadius: 22,
    backgroundColor: LIGHT_VIOLET,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  headerTitle: { color: '#1B1238', fontSize: 20, fontWeight: '900', letterSpacing: 0.3 },

  girl: { alignSelf: 'center', width: 200, height: 200, marginTop: 0, marginBottom: -10 },

  cardBase: {
    alignSelf: 'center',
    width: '92%',
    backgroundColor: '#2A1D66',
    borderRadius: 18,
    padding: 14,
  },
  textCardOverlap: {
    alignSelf: 'center',
    width: '92%',
    backgroundColor: '#2A1D66',
    borderRadius: 18,
    padding: 14,
    marginTop: -8, 
  },
  textCard: {
    alignSelf: 'center',
    width: '92%',
    backgroundColor: '#2A1D66',
    borderRadius: 18,
    padding: 14,
    marginTop: 12,
  },
  introText: { color: '#E9E2FF', fontSize: 13.5, lineHeight: 19 },

  categoryImage: { alignSelf: 'center', width: 175, height: 240, borderRadius: 18, marginTop: 16 },

  title: { color: '#FFFFFF', fontWeight: '800', fontSize: 16, marginTop: 10 },
  body: { color: '#E8E3FF', fontSize: 14, lineHeight: 20, marginTop: 8 },

  dots: { flexDirection: 'row', gap: 6, alignSelf: 'center', paddingTop: 16 },
  dot: { width: 7, height: 7, borderRadius: 3.5, backgroundColor: '#7F6AE6', opacity: 0.35 },
  dotActive: { opacity: 1, width: 18, borderRadius: 9 },
});