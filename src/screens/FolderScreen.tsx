import React, { useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  Pressable,
  FlatList,
  Modal,
  TextInput,
  Alert,
  Animated,
  Easing,
  Image,
} from 'react-native';
import { useJournal } from '../store/journalStore';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { gs } from '../theme';

const BG = require('../assets/onb_bg_stage_purple.png');

const ICON_BACK = require('../assets/icon_back.png');
const ICON_PLUS = require('../assets/icon_plus.png');
const ICON_PARTY = require('../assets/icon_party.png');

type Props = NativeStackScreenProps<RootStackParamList, 'Folder'>;

const LIGHT_VIOLET = '#6897f3ff';

export default function FolderScreen({ route, navigation }: Props) {
  const { folderId } = route.params;
  const { folders, jokes, deleteJoke, createJoke } = useJournal();
  const folder = folders.find(f => f.id === folderId)!;
  const [open, setOpen] = useState(false);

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

  const items = useMemo(
    () => jokes.filter(j => j.folderId === folderId).sort((a, b) => b.createdAt - a.createdAt),
    [jokes, folderId]
  );

  const askDelete = (id: string) =>
    Alert.alert('Delete this joke?', "This action can't be undone", [
      { text: 'Keep it', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteJoke(id) },
    ]);

  return (
    <ImageBackground source={BG} resizeMode="cover" style={StyleSheet.absoluteFillObject}>
   
      <Animated.View style={{ flex: 1, paddingTop: 40, opacity: appear, transform: [{ translateY: transY }] }}>
       
        <View style={styles.topBar}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={styles.iconWrap}>
            <Image source={ICON_BACK} style={styles.icon} />
          </Pressable>

          <View style={styles.headerCapsuleWrap} pointerEvents="none">
            <View style={styles.headerCapsule}>
              <Text style={styles.headerTitle} numberOfLines={1}>
                {folder.name}
              </Text>
            </View>
          </View>

          <Pressable onPress={() => setOpen(true)} hitSlop={10} style={styles.iconWrap}>
            <Image source={ICON_PLUS} style={styles.icon} />
          </Pressable>
        </View>

        {items.length === 0 ? (
          <View style={[styles.empty, { marginTop: 40 }]}>
            <Image source={ICON_PARTY} style={{ width: 32, height: 32, marginBottom: 8 }} />
            <Text style={styles.emptyText}>Nothing here yet — write your first punchline!</Text>
            <Pressable onPress={() => setOpen(true)} style={styles.plusBig}>
              <Image source={ICON_PLUS} style={{ width: 22, height: 22 }} />
            </Pressable>
          </View>
        ) : (
          <FlatList
            data={items}
            keyExtractor={i => i.id}
            contentContainerStyle={{ padding: 16, paddingBottom: 24, paddingTop: 40 }}
            renderItem={({ item }) => (
              <Pressable onLongPress={() => askDelete(item.id)} style={styles.jokeCard}>
                <Image source={ICON_PARTY} style={{ width: 26, height: 26, marginRight: 12 }} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.jokeTitle} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text style={styles.jokeBody} numberOfLines={2}>
                    {item.body}
                  </Text>
                </View>
              </Pressable>
            )}
            ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
          />
        )}
      </Animated.View>

      <CreateJokeModal
        visible={open}
        onClose={() => setOpen(false)}
        onSave={async (title, body) => {
          await createJoke(folderId, title, body);
          setOpen(false);
        }}
      />
    </ImageBackground>
  );
}

function CreateJokeModal({
  visible,
  onClose,
  onSave,
}: {
  visible: boolean;
  onClose: () => void;
  onSave: (title: string, body: string) => void;
}) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const can = title.trim().length > 0 && body.trim().length > 0;

  const save = () => {
    if (!can) return;
    onSave(title, body);
    setTitle('');
    setBody('');
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.modalWrap}>
        <View style={styles.modalCard}>
          <Text style={styles.modalTitle}>Create Joke</Text>
          <View style={styles.inputBox}>
            <TextInput
              placeholder="Title"
              placeholderTextColor="#BFB7E6"
              style={styles.input}
              value={title}
              onChangeText={setTitle}
            />
          </View>
          <View style={[styles.inputBox, { height: 120, paddingVertical: 10 }]}>
            <TextInput
              placeholder="Very funny joke here"
              placeholderTextColor="#BFB7E6"
              style={[styles.input, { height: '100%', textAlignVertical: 'top' }]}
              value={body}
              onChangeText={setBody}
              multiline
            />
          </View>
          <Pressable onPress={save} disabled={!can} style={[gs.btn, { marginTop: 12, opacity: can ? 1 : 0.5 }]}>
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

  jokeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2A1D66',
    borderRadius: 16,
    padding: 12,
  },
  jokeTitle: { color: '#fff', fontWeight: '800' },
  jokeBody: { color: '#BFB7E6', marginTop: 2 },

  modalWrap: { flex: 1, backgroundColor: '#0009', alignItems: 'center', justifyContent: 'center', padding: 20 },
  modalCard: { backgroundColor: '#241650', borderRadius: 18, padding: 16, width: '88%' },
  modalTitle: { color: '#fff', fontWeight: '900', textAlign: 'center', marginBottom: 10 },
  inputBox: {
    backgroundColor: '#0F0B2A',
    borderRadius: 14,
    height: 46,
    justifyContent: 'center',
    paddingHorizontal: 12,
    marginTop: 8,
  },
  input: { color: '#fff', fontSize: 16 },
});