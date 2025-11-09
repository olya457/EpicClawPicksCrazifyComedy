import React, { useMemo, useRef, useState, useCallback } from 'react';
import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  Pressable,
  FlatList,
  Image,
  Modal,
  TextInput,
  Animated,
  Easing,
  Alert,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import { useJournal } from '../store/journalStore';
import { Folder } from '../types/journal';
import { RootStackParamList } from '../navigation/types';
import { gs } from '../theme';

const BG = require('../assets/onb_bg_stage_purple.png');
const ICON_PLUS = require('../assets/icon_plus.png');
const ICON_BACK = require('../assets/icon_back.png');
const ICON_PARTY = require('../assets/icon_party.png');
const ICON_CAP = require('../assets/icon_cap.png');

type Props = NativeStackScreenProps<RootStackParamList, 'JokeJournal'>;

export default function JokeJournalScreen({ navigation }: Props) {
  const { folders, ready, deleteFolder } = useJournal();
  const [createOpen, setCreateOpen] = useState(false);

  useFocusEffect(
    useCallback(() => {
      return () => setCreateOpen(false);
    }, [])
  );

  const appear = useRef(new Animated.Value(0)).current;
  React.useEffect(() => {
    Animated.timing(appear, {
      toValue: 1,
      duration: 380,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, []);
  const transY = appear.interpolate({ inputRange: [0, 1], outputRange: [16, 0] });

  const data = useMemo(() => folders, [folders]);
  const askDelete = (f: Folder) =>
    Alert.alert('Delete folder?', 'This folder and jokes will be removed', [
      { text: 'Keep it', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteFolder(f.id) },
    ]);

  const isFocused = useIsFocused();

  return (
    <ImageBackground source={BG} resizeMode="cover" style={StyleSheet.absoluteFillObject}>
      <Animated.View style={{ flex: 1, paddingTop: 40, opacity: appear, transform: [{ translateY: transY }] }}>
        <View style={styles.topBar}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={styles.iconWrap}>
            <Image source={ICON_BACK} style={styles.icon} />
          </Pressable>

          <View style={styles.headerCapsuleWrap} pointerEvents="none">
            <View style={styles.headerCapsule}>
              <Text style={styles.headerTitle}>Joke Journal</Text>
            </View>
          </View>

          <Pressable onPress={() => setCreateOpen(true)} hitSlop={10} style={styles.iconWrap}>
            <Image source={ICON_PLUS} style={styles.icon} />
          </Pressable>
        </View>

        {ready && data.length === 0 ? (
          <View style={[styles.empty, { marginTop: 40 }]}>
            <Text style={styles.emptyText}>No folders yet! Tap + to start writing</Text>
            <Pressable onPress={() => setCreateOpen(true)} style={styles.plusBig}>
              <Image source={ICON_PLUS} style={{ width: 22, height: 22 }} />
            </Pressable>
          </View>
        ) : (
          <FlatList
            data={data}
            keyExtractor={i => i.id}
            numColumns={2}
            columnWrapperStyle={{ gap: 12 }}
            contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24, paddingTop: 40 }}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => navigation.navigate('Folder', { folderId: item.id })}
                onLongPress={() => askDelete(item)}
                style={styles.folderCard}
              >
                <Image
                  source={item.icon === 'party' ? ICON_PARTY : ICON_CAP}
                  style={{ width: 28, height: 28, marginBottom: 8 }}
                />
                <Text style={styles.folderName} numberOfLines={2}>
                  {item.name}
                </Text>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.jokesCount} jokes</Text>
                </View>
              </Pressable>
            )}
          />
        )}
      </Animated.View>

      {isFocused && <CreateFolderModal visible={createOpen} onClose={() => setCreateOpen(false)} />}
    </ImageBackground>
  );
}

function CreateFolderModal({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { createFolder } = useJournal();
  const [name, setName] = useState('');
  const [icon, setIcon] = useState<Folder['icon']>('party');

  const save = async () => {
    if (!name.trim()) return;
    await createFolder(name.trim(), icon);
    setName('');
    setIcon('party');
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.modalWrap}>
        <View style={styles.modalCard}>
          <Text style={styles.modalTitle}>Create Folder</Text>

          <View style={styles.iconRow}>
            <Pressable onPress={() => setIcon('party')} style={icon === 'party' ? styles.pickActive : styles.pickIdle}>
              <Image source={ICON_PARTY} style={{ width: 32, height: 32 }} />
            </Pressable>
            <Pressable onPress={() => setIcon('cap')} style={icon === 'cap' ? styles.pickActive : styles.pickIdle}>
              <Image source={ICON_CAP} style={{ width: 32, height: 32 }} />
            </Pressable>
          </View>

          <View style={styles.inputBox}>
            <TextInput
              placeholder="Folder Name"
              placeholderTextColor="#BFB7E6"
              style={styles.input}
              value={name}
              onChangeText={setName}
            />
          </View>

          <Pressable
            onPress={save}
            disabled={!name.trim()}
            style={[gs.btn, { marginTop: 12, opacity: name.trim() ? 1 : 0.5 }]}
          >
            <Text style={gs.btnText}>Save</Text>
          </Pressable>

          <Pressable onPress={onClose} style={[gs.btn, { marginTop: 8, backgroundColor: '#5A4E9E' }]}>
            <Text style={gs.btnText}>Cancel</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const LIGHT_VIOLET = '#6897f3ff';

const styles = StyleSheet.create({
  topBar: {
    paddingTop: 12,
    paddingHorizontal: 16,
    height: 60,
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
  headerCapsuleWrap: {
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  headerCapsule: {
    minWidth: 240,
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
  headerTitle: {
    color: '#1B1238',
    fontSize: 20,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  empty: {
    marginHorizontal: 16,
    backgroundColor: '#1B1238EE',
    borderRadius: 18,
    padding: 16,
    alignItems: 'center',
  },
  emptyText: { color: '#EDE9FF', textAlign: 'center' },
  plusBig: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#7A4BFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  folderCard: {
    flex: 1,
    backgroundColor: '#2A1D66',
    borderRadius: 16,
    padding: 12,
    marginTop: 12,
    alignItems: 'center',
  },
  folderName: { color: '#fff', fontWeight: '800', textAlign: 'center' },
  badge: { marginTop: 6, backgroundColor: '#452B9A', borderRadius: 10, paddingHorizontal: 8, paddingVertical: 4 },
  badgeText: { color: '#BFB7E6', fontSize: 12, fontWeight: '700' },
  modalWrap: { flex: 1, backgroundColor: '#0009', alignItems: 'center', justifyContent: 'center', padding: 20 },
  modalCard: { backgroundColor: '#241650', borderRadius: 18, padding: 16, width: '88%' },
  modalTitle: { color: '#fff', fontWeight: '900', textAlign: 'center', marginBottom: 10 },
  iconRow: { flexDirection: 'row', justifyContent: 'center', gap: 16, marginBottom: 14 },
  pickIdle: { opacity: 0.6 },
  pickActive: { opacity: 1 },
  inputBox: { backgroundColor: '#0F0B2A', borderRadius: 14, height: 46, justifyContent: 'center', paddingHorizontal: 12 },
  input: { color: '#fff', fontSize: 16 },
});