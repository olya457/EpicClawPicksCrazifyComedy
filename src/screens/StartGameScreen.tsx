import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  TextInput,
  Pressable,
  Animated,
  Easing,
  FlatList,
  Image,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types'; 
import { gs } from '../theme'; 

const BG = require('../assets/onb_bg_stage_purple.png');
const ICON_PLUS = require('../assets/icon_plus.png');
const ICON_MINUS = require('../assets/icon_minus.png');
const ICON_TRASH = require('../assets/icon_trash.png');
const ICON_BACK = require('../assets/icon_back.png');

type Props = NativeStackScreenProps<RootStackParamList, 'StartGame'>;

const MIN_PLAYERS = 2;
const MAX_PLAYERS = 6;
const MIN_ROUNDS = 1;
const MAX_ROUNDS = 4;

type Player = { id: string; name: string };

const LIGHT_VIOLET = '#6897f3ff'; 

export default function StartGameScreen({ navigation }: Props) {
  const [players, setPlayers] = useState<Player[]>([
    { id: 'p1', name: 'Player 1' },
    { id: 'p2', name: 'Player 2' },
  ]);
  const [rounds, setRounds] = useState(1);

  const appear = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(appear, {
      toValue: 1,
      duration: 450,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [appear]);
  const translateY = appear.interpolate({ inputRange: [0, 1], outputRange: [16, 0] });

  const valid = useMemo(
    () =>
      players.length >= MIN_PLAYERS &&
      players.length <= MAX_PLAYERS &&
      rounds >= MIN_ROUNDS &&
      rounds <= MAX_ROUNDS &&
      players.every((p) => p.name.trim().length > 0),
    [players, rounds]
  );

  const addPlayer = () => {
    if (players.length < MAX_PLAYERS) {
      setPlayers((p) => [...p, { id: `p${Date.now()}`, name: `Player ${p.length + 1}` }]);
    }
  };

  const removePlayer = (id: string) => {
    if (players.length > MIN_PLAYERS) setPlayers((p) => p.filter((x) => x.id !== id));
  };

  const changeName = (id: string, name: string) =>
    setPlayers((p) => p.map((x) => (x.id === id ? { ...x, name } : x)));

  const decRounds = () => setRounds((r) => Math.max(MIN_ROUNDS, r - 1));
  const incRounds = () => setRounds((r) => Math.min(MAX_ROUNDS, r + 1));

  const clearIfDefault = (id: string, currentName: string) => {
    if (/^Player\s+\d+$/i.test(currentName.trim())) changeName(id, '');
  };

  const onNext = () => {
    if (!valid) return;
    navigation.navigate('RandomCategory', {
      players,
      currentIndex: 0,
      rounds,
      round: 1,
      totals: {},
    });
  };

  return (
    <ImageBackground source={BG} resizeMode="cover" style={StyleSheet.absoluteFillObject}>
      <Animated.View style={[styles.wrap, { opacity: appear, transform: [{ translateY }] }]}>

        <View style={styles.topRow}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={styles.iconWrap}>
            <Image source={ICON_BACK} style={styles.icon} />
          </Pressable>

          <View style={styles.headerCapsuleWrap} pointerEvents="none">
            <View style={styles.headerCapsule}>
              <Text style={styles.headerTitle} numberOfLines={1}>
                Before We Hit the Stage…
              </Text>
            </View>
          </View>

          <View style={styles.spacer} />
        </View>
    

        <View style={styles.card}>
          <Text style={styles.cardHeader}>Enter player nicknames</Text>
          <FlatList
            data={players}
            keyExtractor={(p) => p.id}
            renderItem={({ item, index }) => (
              <View style={styles.row}>
                <Text style={styles.label}>Player</Text>
                <View style={styles.inputWrap}>
                  <TextInput
                    value={item.name}
                    onChangeText={(t) => changeName(item.id, t)}
                    onFocus={() => clearIfDefault(item.id, item.name)}
                    placeholder="Enter name"
                    placeholderTextColor="#BFB7E6"
                    style={styles.input}
                    returnKeyType="done"
                  />
                  {players.length > MIN_PLAYERS && index >= 2 && (
                    <Pressable onPress={() => removePlayer(item.id)} hitSlop={8} style={styles.iconOnlyBtn}>
                      <Image source={ICON_TRASH} style={{ width: 18, height: 18 }} />
                    </Pressable>
                  )}
                </View>
              </View>
            )}
            ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
          />
          <Pressable
            onPress={addPlayer}
            disabled={players.length >= MAX_PLAYERS}
            style={[styles.iconOnlyBtnBig, players.length >= MAX_PLAYERS && { opacity: 0.4 }]}
          >
            <Image source={ICON_PLUS} style={{ width: 22, height: 22 }} />
          </Pressable>
        </View>

        <View style={styles.cardSmall}>
          <Text style={styles.cardHeader}>How many rounds tonight?</Text>
          <View style={styles.roundsRow}>
            <Pressable onPress={decRounds} hitSlop={10} style={styles.iconOnlyBtnBig}>
              <Image source={ICON_MINUS} style={{ width: 22, height: 22 }} />
            </Pressable>
            <View style={styles.roundBadge}>
              <Text style={styles.roundText}>{rounds}</Text>
            </View>
            <Pressable onPress={incRounds} hitSlop={10} style={styles.iconOnlyBtnBig}>
              <Image source={ICON_PLUS} style={{ width: 22, height: 22 }} />
            </Pressable>
          </View>
        </View>

        <Pressable onPress={onNext} disabled={!valid} style={[gs.btn, styles.nextBtn, !valid && { opacity: 0.5 }]}>
          <Text style={gs.btnText}>Next</Text>
        </Pressable>
      </Animated.View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, paddingHorizontal: 16, paddingTop: 44, paddingBottom: 24 },

  topRow: {
    paddingHorizontal: 4, 
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 40, 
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
  headerCapsuleWrap: {
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center',
    paddingHorizontal: 10,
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


  card: { backgroundColor: '#271C5AE6', borderRadius: 18, padding: 16 },
  cardSmall: { backgroundColor: '#271C5AE6', borderRadius: 18, padding: 16, marginTop: 14 },
  cardHeader: { color: 'white', fontSize: 16, fontWeight: '800', marginBottom: 10 },
  row: { gap: 6 },
  label: { color: '#BFB7E6', fontSize: 12, fontWeight: '600' },
  inputWrap: {
    backgroundColor: '#1C1244',
    borderRadius: 14,
    height: 46,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  input: { color: 'white', fontSize: 16, padding: 0 },

  iconOnlyBtn: {
    position: 'absolute',
    right: 10,
    top: 14,
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconOnlyBtnBig: {
    width: 42,
    height: 42,
    alignSelf: 'center',
    marginTop: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  roundsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 14 },
  roundBadge: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#0F0B2A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  roundText: { color: 'white', fontWeight: '800', fontSize: 16 },
  nextBtn: { marginTop: 18 },
});