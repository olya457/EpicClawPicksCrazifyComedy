import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View, Text, ImageBackground, Image, StyleSheet,
  Pressable, Animated, Easing, Modal, ScrollView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { gs } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'RandomCategory'>;

const BG = require('../assets/onb_bg_stage_purple.png');
const LOADER_BG = require('../assets/loader_bg_stage.png');
const CLAW = require('../assets/claw_idle.png');

const ICON_PAUSE = require('../assets/icon_pause.png');
const ICON_BACK = require('../assets/icon_back.png'); 

const IMG_STORY = require('../assets/Fiascos.png');
const IMG_ONE_LINER = require('../assets/Zingers.png');
const IMG_ROAST = require('../assets/Relay.png');
const IMG_WHAT_IF = require('../assets/Absurdities.png');
const IMG_PARODY = require('../assets/Pitch.png');

const TASKS: Record<string, string[]> = {
  'Storytime Fiascos': [
    'Tell a short disaster story with a surprise ending. Topic: First day at the gym.',
    'Do a 3-beat story (setup → worse → ridiculous). Topic: Cooking a “simple” dinner.',
    'Confess a tiny mistake like it’s a crime thriller. Topic: Sending a message to the wrong chat.',
    'Tell it like a nature documentary. Topic: Roommate vs. the fridge ecosystem.',
    'Build tension, then undercut it. Topic: Meeting the neighbor’s “friendly” dog.',
    'Use the rule of three. Topic: Traveling with budget airlines.',
    'End with a callback to the first sentence. Topic: The “perfect” morning routine.',
    'Tell it as if you’re an eyewitness on the news. Topic: The laundry shrinking incident.',
  ],
  'One-Liner Zingers': [
    'Write three one-liners; pause after each. Topic: Coffee addiction.',
    'Do five rapid puns. Topic: Fruits in the supermarket.',
    'One sentence, double meaning. Topic: Online dating bios.',
    'Three sarcastic “motivational quotes.” Topic: Monday productivity.',
    'Two short misdirections (set up → flip). Topic: Tech support calls.',
    'Three “If X were honest…” lines. Topic: Fitness influencers.',
    'Three “I knew I was old when…” lines. Topic: New slang.',
    'Three “I’m not saying X, but…” burns. Topic: Public transport etiquette.',
  ],
  'Roast Relay': [
    'Gentle roast, then quick compliment. Topic: The group’s fashion choices.',
    'Roast an object like it’s a rival. Topic: That ancient phone.',
    'Roast a situation, not a person. Topic: Office birthday parties.',
    'Roast a trend, then admit you do it too. Topic: Wellness hacks.',
    '“If this chair could talk…” roast. Topic: Your posture.',
    'Roast like a sports commentator. Topic: Grocery self-checkout chaos.',
    'Roast your past self, kindly. Topic: Teen hairstyle choices.',
    'Roast a fictional villain as your life coach. Topic: Procrastination.',
  ],
  'What-If Absurdities': [
    'Pitch a “scientific” theory with fake confidence. Topic: Why socks disappear in washers.',
    'Imagine a law that clearly you wrote. Topic: Banning small talk.',
    'Alternate universe riff. Topic: Cats running customer service.',
    'Over-serious TED talk about something dumb. Topic: The correct way to eat chips.',
    'If objects had group chats. Topic: Keys, wallet, phone.',
    'Conspiracy parody. Topic: Elevators choosing our fate.',
    '“Breaking news” chaos. Topic: The toaster uprising.',
    'Children’s story tone for adults. Topic: Grown-up bedtime struggles.',
  ],
  'Parody Pitch': [
    'Fake ad with an absurd benefit. Topic: A pen that writes your excuses.',
    'Movie trailer voice. Topic: Cleaning your room, epic edition.',
    'Influencer unboxing gone wrong. Topic: Mystery subscription box.',
    'Cooking show spoof. Topic: Instant noodles gourmet.',
    'Fitness coach parody. Topic: 5-second workout plan.',
    'Tech keynote parody. Topic: A charger that judges you.',
    'Travel vlogger style. Topic: Exotic journey to… the couch.',
    'Tutorial that escalates. Topic: How to fold a fitted sheet (badly).',
  ],
};

const CATEGORIES = [
  { key: 'Storytime Fiascos', img: IMG_STORY },
  { key: 'One-Liner Zingers', img: IMG_ONE_LINER },
  { key: 'Roast Relay', img: IMG_ROAST },
  { key: 'What-If Absurdities', img: IMG_WHAT_IF },
  { key: 'Parody Pitch', img: IMG_PARODY },
];

const LIGHT_VIOLET = '#223A4A'; 

export default function RandomCategoryScreen({ route, navigation }: Props) {
  const { players, currentIndex, rounds, round, totals } = route.params;
  const currentName = players[currentIndex]?.name ?? 'Player';

  const appear = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(appear, { toValue: 1, duration: 380, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  }, [appear]);

  const drop = useRef(new Animated.Value(0)).current;
  const swing = useRef(new Animated.Value(0)).current;

  const [grabbedIdx, setGrabbedIdx] = useState<number | null>(null);
  const [showTask, setShowTask] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(swing, { toValue: 1, duration: 1200, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(swing, { toValue: 0, duration: 1200, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      ])
    ).start();
  }, [swing]);

  const ropeScale = drop.interpolate({ inputRange: [0, 1], outputRange: [1, 1.55] });
  const ropeY = drop.interpolate({ inputRange: [0, 1], outputRange: [-220, 156] });
  const rotate = swing.interpolate({ inputRange: [0, 1], outputRange: ['-2.5deg', '2.5deg'] });
  const cardY = drop.interpolate({ inputRange: [0, 1], outputRange: [-20, 215] });

  const randomIndex = () => Math.floor(Math.random() * CATEGORIES.length);

  const onGrab = () => {
    if (paused) return;
    const chosen = randomIndex();
    setGrabbedIdx(null);
    Animated.sequence([
      Animated.timing(drop, { toValue: 1, duration: 650, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.delay(160),
      Animated.timing(drop, { toValue: 0.5, duration: 520, easing: Easing.inOut(Easing.cubic), useNativeDriver: true }),
    ]).start(() => setGrabbedIdx(chosen));
  };

  const activeCategory = useMemo(() => (grabbedIdx == null ? null : CATEGORIES[grabbedIdx].key), [grabbedIdx]);
  const randomTask = useMemo(() => {
    if (!activeCategory) return '';
    const list = TASKS[activeCategory] ?? [];
    return list[Math.floor(Math.random() * list.length)] ?? '';
  }, [activeCategory]);

  const goRate = () => {
    setShowTask(false);
    if (!activeCategory) return;
    navigation.replace('Rating', {
      players,
      currentIndex,
      category: activeCategory,
      task: randomTask,
      rounds,
      round,
      totals,
    });
  };

  return (
    <ImageBackground source={BG} resizeMode="cover" style={StyleSheet.absoluteFillObject}>
      <Animated.View style={{ flex: 1, opacity: appear, transform: [{ translateY: appear.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }}>
    
        <View style={styles.topRow}>
    
          <View style={styles.leftWrap}>
            <View style={styles.headerCapsule}>
              <Text style={styles.headerTitle} numberOfLines={1}>
                {currentName}
              </Text>
            </View>
          </View>

          <Pressable hitSlop={10} onPress={() => setPaused(true)} style={styles.iconWrap}>
            <Image source={ICON_PAUSE} style={styles.icon} />
          </Pressable>
        </View>

        <View style={styles.stage}>
          <View style={styles.pileArea}>
            {CATEGORIES.map((c, i) => (
              <Image key={c.key} source={c.img} resizeMode="contain" style={[styles.pileCard, PILE_TRANSFORMS[i % PILE_TRANSFORMS.length]]} />
            ))}
          </View>

          {grabbedIdx != null && (
            <Animated.View style={[styles.raisedCardWrap, { transform: [{ translateY: cardY }] }]}>
              <Image source={CATEGORIES[grabbedIdx].img} style={styles.raisedCard} resizeMode="contain" />
              <Text style={styles.cardTitle} numberOfLines={2}>{activeCategory}</Text>
            </Animated.View>
          )}

          <Animated.Image
            source={CLAW}
            resizeMode="contain"
            style={[styles.claw, { transform: [{ translateY: ropeY }, { rotate }, { scaleY: ropeScale }] }]}
          />
        </View>

        {!activeCategory && (
          <Pressable onPress={onGrab} style={[gs.btn, styles.cta]}>
            <Text style={gs.btnText}>Grab a Card</Text>
          </Pressable>
        )}
        {activeCategory && (
          <Pressable onPress={() => setShowTask(true)} style={[gs.btn, styles.cta]}>
            <Text style={gs.btnText}>Take the Stage</Text>
          </Pressable>
        )}
      </Animated.View>

      <Modal visible={showTask} animationType="fade" transparent>
        <ImageBackground source={LOADER_BG} resizeMode="cover" style={styles.modalBg}>
          <View style={styles.taskCard}>
            <Text style={styles.taskHeader}>{activeCategory}</Text>
            <ScrollView style={{ maxHeight: 260 }}>
              <Text style={styles.taskText}>{randomTask}</Text>
            </ScrollView>
            <View style={{ height: 12 }} />
            <Pressable onPress={goRate} style={[gs.btn, { marginHorizontal: 0 }]}>
              <Text style={gs.btnText}>End Performance</Text>
            </Pressable>
          </View>
        </ImageBackground>
      </Modal>

      <PauseModal visible={paused} onResume={() => setPaused(false)} onQuit={() => navigation.replace('Main')} />
    </ImageBackground>
  );
}

const PILE_TRANSFORMS = [
  { left: -6,  bottom: -8,  width: 150, transform: [{ rotate: '-10deg' }] },
  { left: 86,  bottom: -12, width: 150, transform: [{ rotate: '6deg' }] },
  { right: 92, bottom: -10, width: 150, transform: [{ rotate: '-4deg' }] },
  { right: -8, bottom: -8,  width: 150, transform: [{ rotate: '9deg' }] },
  { left: 38,  bottom: -16, width: 150, transform: [{ rotate: '2deg' }] },
];

const styles = StyleSheet.create({

  topRow: {
    paddingTop: 44, 
    paddingHorizontal: 16,
    height: 94, 
    flexDirection: 'row',
    justifyContent: 'space-between', 
    alignItems: 'center',
    marginBottom: 40, 
  },
 
  iconWrap: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: LIGHT_VIOLET,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: { 
    width: 36, 
    height: 36, 
  },
  
  leftWrap: {
    flexGrow: 0,
    marginRight: 'auto', 
  },

  headerCapsule: {
    minWidth: 160,
    paddingHorizontal: 20,
    height: 36, 
    borderRadius: 18,
    backgroundColor: LIGHT_VIOLET,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#FFFFFF',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  headerTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '800', letterSpacing: 0.3 },

  stage: { flex: 1, alignItems: 'center', justifyContent: 'flex-end' },

  claw: { position: 'absolute', top: -150, width: 220, height: 430, zIndex: 10 },

  pileArea: { width: '100%', height: 200, position: 'absolute', bottom: 0 },
  pileCard: { position: 'absolute', opacity: 0.98 },

  raisedCardWrap: { position: 'absolute', top: 130, alignItems: 'center', justifyContent: 'center', zIndex: 5 },
  raisedCard: { width: 230, height: 290 },
  cardTitle: { position: 'absolute', color: '#fff', fontWeight: '800', fontSize: 20, textAlign: 'center' },

  cta: { marginHorizontal: 20, marginBottom: 22 },

  modalBg: { flex: 1, justifyContent: 'center', padding: 20 },
  taskCard: { backgroundColor: '#1B1238EE', borderRadius: 18, padding: 16 },
  taskHeader: { color: '#fff', fontSize: 18, fontWeight: '800', marginBottom: 10, textAlign: 'center' },
  taskText: { color: '#E8E3FF', fontSize: 15, lineHeight: 21 },
});

function PauseModal({ visible, onResume, onQuit }: { visible: boolean; onResume: () => void; onQuit: () => void }) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={{ flex: 1, backgroundColor: '#0009', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
        <View style={{ backgroundColor: '#241650', borderRadius: 18, padding: 16, width: '88%' }}>
          <Text style={{ color: '#fff', fontWeight: '800', fontSize: 18, textAlign: 'center' }}>Show Paused</Text>
          <Text style={{ color: '#D9D3FF', marginTop: 8, textAlign: 'center' }}>Take a breath, grab a sip, or brainstorm your next punchline.</Text>
          <View style={{ height: 12 }} />
          <Pressable onPress={onResume} style={[gs.btn, { marginHorizontal: 0 }]}>
            <Text style={gs.btnText}>Resume</Text>
          </Pressable>
          <View style={{ height: 8 }} />
          <Pressable onPress={onQuit} style={[gs.btn, { marginHorizontal: 0, backgroundColor: '#5A4E9E' }]}>
            <Text style={gs.btnText}>Quit to Home</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}