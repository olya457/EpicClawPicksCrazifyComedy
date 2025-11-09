import React, { useEffect, useMemo, useRef } from 'react';
import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  Image,
  Animated,
  Easing,
  ScrollView,
  Pressable,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type RootStackParamList = {

  Result: { players: Array<{ id: string; name: string }>; totals: { [playerId: string]: number[] } };
  Main: undefined;
};
type Props = NativeStackScreenProps<RootStackParamList, 'Result'>;

const BG = require('../assets/onb_bg_stage_purple.png');

const GIRL = require('../assets/onb_girl_1.png');
const ICON_BACK = require('../assets/icon_back.png'); 

const LIGHT_VIOLET = '#6897f3ff'; 

const VERTICAL_OFFSET = 60;

export default function ResultScreen({ route, navigation }: Props) {
  const { top, bottom } = useSafeAreaInsets();
  const { players, totals } = route.params;

  const rows = useMemo(() => {
    return players
      .map(p => {
        const arr = totals[p.id] ?? [];
        const avg = arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;
        return { id: p.id, name: p.name, avg };
      })
      .sort((a, b) => b.avg - a.avg);
  }, [players, totals]);

  const winner = rows[0];
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.stagger(120, [
      Animated.timing(a, { toValue: 0.33, duration: 320, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(a, { toValue: 0.66, duration: 320, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(a, { toValue: 1, duration: 320, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
    ]).start();
  }, [a]);

  const o1 = a.interpolate({ inputRange: [0, 0.33], outputRange: [0, 1] });
  const y1 = a.interpolate({ inputRange: [0, 0.33], outputRange: [14, 0] });
 
  const o2 = a.interpolate({ inputRange: [0.33, 0.66], outputRange: [0, 1] });
  const y2 = a.interpolate({ inputRange: [0.33, 0.66], outputRange: [18, 0] });

  const o3 = a.interpolate({ inputRange: [0.66, 1], outputRange: [0, 1] });
  const y3 = a.interpolate({ inputRange: [0.66, 1], outputRange: [22, 0] });

  return (
    <ImageBackground source={BG} resizeMode="cover" style={{ flex: 1 }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingTop: top + 30, 
          paddingBottom: (bottom || 0) + 220,
        }}
        scrollIndicatorInsets={{ top, bottom }}
      >
      
        <Animated.View style={[styles.topRow, { 
          paddingTop: VERTICAL_OFFSET, 
          opacity: o1, transform: [{ translateY: y1 }] 
        }]}>
        
          <Pressable onPress={() => navigation.navigate('Main')} hitSlop={10} style={styles.iconWrap}>
            <Image source={ICON_BACK} style={styles.icon} />
          </Pressable>

          <View style={styles.headerCapsuleWrap} pointerEvents="none">
            <View style={styles.headerCapsule}>
              <Text style={styles.headerTitle} numberOfLines={1}>
                Final Standings
              </Text>
            </View>
          </View>

          <View style={styles.emptyIconWrap} />
        </Animated.View>
  
        <Animated.View style={[styles.card, { 
            marginTop: 50, 
            opacity: o2, 
            transform: [{ translateY: y2 }] 
          }]}>
          {!!winner && <Text style={styles.winner}>🏆 {winner.name} 🏆</Text>}

          {rows.map((item, index) => (
            <View key={item.id} style={[styles.row, { marginTop: index === 0 ? 0 : 8 }]}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.score}>{item.avg.toFixed(1)}</Text>
            </View>
          ))}

          <Pressable
            onPress={() => navigation.navigate('Main')}
            hitSlop={10}
            style={({ pressed }) => [
              styles.inlineBtn,
              pressed && { transform: [{ translateY: 1 }] },
            ]}
          >
            <Text style={styles.inlineBtnText}>Go to Main</Text>
          </Pressable>
        </Animated.View>

        <Animated.View style={{ opacity: o3, transform: [{ translateY: y3 }], marginTop: 16 }}>
          <Image source={GIRL} style={styles.girl} resizeMode="contain" />
          <Pressable
            onPress={() => navigation.navigate('Main')}
            hitSlop={10}
            style={({ pressed }) => [
              styles.returnBtn,
              pressed && { transform: [{ translateY: 1 }] },
            ]}
          >
            <Text style={styles.returnBtnText}>Return Home</Text>
          </Pressable>
        </Animated.View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
 
  topRow: {
    paddingHorizontal: 16,
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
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
  emptyIconWrap: {
    width: 50,
    height: 50,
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

  card: {
    marginHorizontal: 24,
    backgroundColor: '#1B1238EE',
    borderRadius: 18,
    padding: 16,
  },
  winner: { color: '#FFD769', fontWeight: '900', textAlign: 'center', fontSize: 18, marginBottom: 10 },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#2A1D66',
    padding: 12,
    borderRadius: 12,
  },
  name: { color: '#FFFFFF', fontWeight: '700' },
  score: { color: '#FFFFFF', fontWeight: '900' },

  inlineBtn: {
    marginTop: 12,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#6C49FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inlineBtnText: { color: '#fff', fontSize: 16, fontWeight: '800', letterSpacing: 0.3 },

  girl: {
    width: '100%',
    height: 240,
    alignSelf: 'center',
  },

  returnBtn: {
    marginTop: 8,
    marginHorizontal: 24,
    height: 54,
    borderRadius: 16,
    backgroundColor: '#6C49FF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  returnBtnText: { color: '#fff', fontSize: 18, fontWeight: '800', letterSpacing: 0.3 },
});