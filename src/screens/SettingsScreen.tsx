import React, { useEffect, useRef, useState } from 'react';
import {
  View, Text, ImageBackground, StyleSheet, Pressable, Animated, Easing, Share, Switch, Image, Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useJournal } from '../store/journalStore';
import { gs } from '../theme';

const BG = require('../assets/onb_bg_stage_purple.png');
const ICON_BACK = require('../assets/icon_back.png');
const LIGHT_VIOLET = '#C9B6FF';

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
          <Pressable onPress={() => navigation.goBack()} hitSlop={10}>
            <Image source={ICON_BACK} style={{ width: 36, height: 36 }} />
          </Pressable>

          <View style={styles.centerWrap} pointerEvents="none">
            <View style={styles.headerCapsule}>
              <Text style={styles.headerTitle}>Settings</Text>
            </View>
          </View>

          <View style={{ width: 36, height: 36 }} />
        </View>

        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.rowText}>Notifications</Text>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#6A3FB8', true: '#BDA6FF' }}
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
  topBar: { paddingTop: 12, height: 96, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  centerWrap: { position: 'absolute', left: 0, right: 0, top: 10, alignItems: 'center' },
  headerCapsule: {
    minWidth: 200, paddingHorizontal: 20, height: 44, borderRadius: 22, backgroundColor: LIGHT_VIOLET,
    alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 }, elevation: 3,
  },
  headerTitle: { color: '#1B1238', fontSize: 20, fontWeight: '900', textAlign: 'center', letterSpacing: 0.3 },
  card: { marginTop: 8, backgroundColor: '#2C175F', borderRadius: 24, padding: 16 },
  row: {
    height: 56, borderRadius: 16, backgroundColor: '#8F32C6', paddingHorizontal: 16, marginBottom: 12,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  rowText: { color: '#FFFFFF', fontWeight: '800', fontSize: 15 },
  chev: { color: '#FFE8FF', fontSize: 26, lineHeight: 26 },
  rowDestructive: {
    height: 56, borderRadius: 16, backgroundColor: '#5E1530', borderWidth: 2, borderColor: '#FF3B6B',
    paddingHorizontal: 16, marginBottom: 12, alignItems: 'center', justifyContent: 'center',
  },
  rowDestructiveText: { color: '#FFDEE6', fontWeight: '900', fontSize: 15 },
});
