import React, { useEffect, useRef, useState } from 'react';
import {
  View, Text, ImageBackground, StyleSheet, Pressable, Animated, Easing, Share, Switch, Image, Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useJournal } from '../store/journalStore';
import { gs } from '../theme';

const BG = require('../assets/onb_bg_stage_purple.png');
const ICON_BACK = require('../assets/icon_back.png');
const LIGHT_VIOLET = '#6897f3ff';

export default function SettingsScreen({ navigation }: any) {
  const { wipeAll } = useJournal();
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    (async () => {
      const v = await AsyncStorage.getItem('settings_notifications');
      if (v != null) setNotifications(v === '1');
    })();
  }, []);
  useEffect(() => {
    AsyncStorage.setItem('settings_notifications', notifications ? '1' : '0');
  }, [notifications]);

  const appear = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(appear, { toValue: 1, duration: 380, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  }, []);
  const dy = appear.interpolate({ inputRange: [0, 1], outputRange: [16, 0] });

  const onShare = async () => {
    try { await Share.share({ message: 'Epic Claw Comedy — try it with friends! https://example.com/app' }); } catch {}
  };

  const confirmWipe = () => {
    Alert.alert(
      'Delete saved data?',
      'This will remove all folders, jokes and app settings on this device.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await wipeAll(); 
            await AsyncStorage.multiRemove(['settings_notifications']); 
            setNotifications(true);
            Alert.alert('Done', 'All saved data has been deleted.');
          },
        },
      ]
    );
  };

  return (
    <ImageBackground source={BG} resizeMode="cover" style={StyleSheet.absoluteFillObject}>
      <Animated.View style={[styles.wrap, { opacity: appear, transform: [{ translateY: dy }] }]}>
        <View style={styles.topBar}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={styles.iconWrap}>
            <Image source={ICON_BACK} style={styles.icon} />
          </Pressable>

          <View style={styles.headerCapsuleWrap} pointerEvents="none">
            <View style={styles.headerCapsule}>
              <Text style={styles.headerTitle}>Settings</Text>
            </View>
          </View>

          <View style={styles.spacer} />
        </View>

        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.rowText}>Notifications</Text>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#8379eaff', true: '#BDA6FF' }}
              thumbColor={notifications ? '#FFFFFF' : '#EDE9FF'}
            />
          </View>

          <Pressable style={styles.row} onPress={onShare}>
            <Text style={styles.rowText}>Share the App</Text>
            <Text style={styles.chev}>›</Text>
          </Pressable>

          <Pressable onPress={confirmWipe} style={styles.rowDestructive}>
            <Text style={styles.rowDestructiveText}>Delete Saved Data</Text>
          </Pressable>
        </View>
      </Animated.View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, paddingHorizontal: 16, paddingTop: 44, paddingBottom: 24 },
  topBar: { paddingTop: 12, height: 60, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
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
    minWidth: 200, paddingHorizontal: 20, height: 44, borderRadius: 22, backgroundColor: LIGHT_VIOLET,
    alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 }, elevation: 3,
  },
  headerTitle: { color: '#1B1238', fontSize: 20, fontWeight: '900', textAlign: 'center', letterSpacing: 0.3 },
  card: { marginTop: 48, backgroundColor: '#263669ff', borderRadius: 24, padding: 16 },
  row: {
    height: 56, borderRadius: 16, backgroundColor: '#7f97f3ff', paddingHorizontal: 16, marginBottom: 12,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  rowText: { color: '#FFFFFF', fontWeight: '800', fontSize: 15 },
  chev: { color: '#FFE8FF', fontSize: 26, lineHeight: 26 },
  rowDestructive: {
    height: 56, borderRadius: 16, backgroundColor: '#2b0b9eff', borderWidth: 2, borderColor: '#ded883ff',
    paddingHorizontal: 16, marginBottom: 12, alignItems: 'center', justifyContent: 'center',
  },
  rowDestructiveText: { color: '#FFDEE6', fontWeight: '900', fontSize: 15 },
});