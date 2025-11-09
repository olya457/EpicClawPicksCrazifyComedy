import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  Pressable,
  Image,
  ScrollView,
  Modal,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, ScoresMap } from '../navigation/types'; 
import { gs } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Rating'>;

const BG = require('../assets/onb_bg_stage_purple.png');
const ICON_PAUSE = require('../assets/icon_pause.png');
const ICON_BACK = require('../assets/icon_back.png'); 

const LIGHT_VIOLET = '#6897f3ff';

export default function RatingScreen({ route, navigation }: Props) {
 
  const { players, currentIndex, category, task, rounds, round, totals } = route.params;

  const [paused, setPaused] = useState(false);

  const voters = useMemo(
    () => players.filter((_, i) => i !== currentIndex),
    [players, currentIndex]
  );
  const [scores, setScores] = useState<Record<string, number>>({});
  const allRated = voters.every((v) => scores[v.id] && scores[v.id] > 0);
  const setScore = (id: string, s: number) =>
    setScores((prev) => ({ ...prev, [id]: s }));

  const nextPerformer = () => {
    if (!allRated) return;
    const perfId = players[currentIndex].id;
    const graded = Object.values(scores);
    const avg =
      graded.reduce((a, b) => a + b, 0) / Math.max(graded.length, 1);

    const newTotals: ScoresMap = {
      ...totals,
      [perfId]: [...(totals[perfId] ?? []), avg],
    };
    const isLastPerformer = currentIndex === players.length - 1;

    if (isLastPerformer) {
      const nextRound = round + 1;
      if (nextRound > rounds) {
    
        navigation.replace('Result', { players, totals: newTotals, rounds });
      } else {
        navigation.replace('RandomCategory', {
          players,
          currentIndex: 0,
          rounds,
          round: nextRound,
          totals: newTotals,
        });
      }
    } else {
      navigation.replace('RandomCategory', {
        players,
        currentIndex: currentIndex + 1,
        rounds,
        round,
        totals: newTotals,
      });
    }
  };

  return (
    <ImageBackground source={BG} resizeMode="cover" style={StyleSheet.absoluteFillObject}>
    
      <View style={styles.topRow}>
  
        <View style={styles.emptyIconWrap} />

        <View style={styles.headerCapsuleWrap} pointerEvents="none">
          <View style={styles.headerCapsule}>
            <Text style={styles.headerTitle} numberOfLines={1}>
              Rate That Set 🎭
            </Text>
          </View>
        </View>

        <Pressable onPress={() => setPaused(true)} hitSlop={10} style={styles.iconWrap}>
          <Image source={ICON_PAUSE} style={styles.icon} />
        </Pressable>
      </View>


      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <View style={styles.centerBox}>
          <Text style={styles.label}>Performer: {players[currentIndex].name}</Text>
          <Text style={styles.sub}>{category}</Text>
          <Text style={styles.task}>{task}</Text>

          <View style={{ height: 14 }} />
          {voters.map((v) => (
            <View key={v.id} style={styles.voterRow}>
              <Text style={styles.voterName}>{v.name}</Text>
              <View style={styles.starsRow}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <Pressable
                    key={s}
                    style={[styles.star, scores[v.id] === s && styles.starActive]}
                    onPress={() => setScore(v.id, s)}
                  >
                    <Text
                      style={[
                        styles.starText,
                        scores[v.id] === s && styles.starTextActive,
                      ]}
                    >{`+${s}`}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <Pressable
        disabled={!allRated}
        onPress={nextPerformer}
        style={[gs.btn, styles.cta, !allRated && { opacity: 0.5 }]}
      >
        <Text style={gs.btnText}>Next Performer</Text>
      </Pressable>

      <PauseModal
        visible={paused}
        onResume={() => setPaused(false)}
        onQuit={() => navigation.replace('Main')}
      />
    </ImageBackground>
  );
}

function PauseModal({
  visible,
  onResume,
  onQuit,
}: {
  visible: boolean;
  onResume: () => void;
  onQuit: () => void;
}) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View
        style={{
          flex: 1,
          backgroundColor: '#0009',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 20,
        }}
      >
        <View
          style={{
            backgroundColor: '#241650',
            borderRadius: 18,
            padding: 16,
            width: '88%',
          }}
        >
          <Text
            style={{ color: '#fff', fontWeight: '800', fontSize: 18, textAlign: 'center' }}
          >
            Show Paused
          </Text>
          <Text style={{ color: '#D9D3FF', marginTop: 8, textAlign: 'center' }}>
            Take a breath, grab a sip, or brainstorm your next punchline.
          </Text>
          <View style={{ height: 12 }} />
          <Pressable onPress={onResume} style={[gs.btn, { marginHorizontal: 0 }]}>
            <Text style={gs.btnText}>Resume</Text>
          </Pressable>
          <View style={{ height: 8 }} />
          <Pressable
            onPress={onQuit}
            style={[gs.btn, { marginHorizontal: 0, backgroundColor: '#5A4E9E' }]}
          >
            <Text style={gs.btnText}>Quit to Home</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({

  topRow: {
    paddingTop: 52, 
    paddingHorizontal: 16,
    height: 94,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
 
  emptyIconWrap: {
    width: 50,
    height: 50,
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
 
  headerCapsuleWrap: {
    flex: 1, 
    alignItems: 'center',
    justifyContent: 'center',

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

  centerBox: {
    marginTop: 40,
    marginHorizontal: 24,
    backgroundColor: '#1B1238EE',
    borderRadius: 18,
    padding: 16,
  },
  label: { color: '#EDE9FF', fontWeight: '800', textAlign: 'center' },
  sub: { color: '#C7BFFF', marginTop: 6, textAlign: 'center' },
  task: { color: '#B9B2E9', marginTop: 8, textAlign: 'center' },

  voterRow: { marginTop: 14 },
  voterName: { color: 'white', marginBottom: 8, textAlign: 'center', fontWeight: '700' },
  starsRow: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  star: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#2C1E6B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  starActive: { backgroundColor: '#7A4BFF' },
  starText: { color: '#9B92D7', fontWeight: '800' },
  starTextActive: { color: 'white' },

  cta: { marginHorizontal: 20, marginBottom: 22, marginTop: 18 },
});