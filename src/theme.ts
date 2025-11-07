import { StyleSheet } from 'react-native';

export const Colors = {
  bg: '#0B0D13',
  card: '#131723',
  text: '#E6E8EF',
  sub: '#A9B1C6',
  primary: '#6EE7F0',
};

export const gs = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.bg, padding: 20 },
  h1: { fontSize: 28, fontWeight: '800', color: Colors.text },
  p: { fontSize: 16, color: Colors.sub, marginTop: 8 },
  btn: {
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: { fontSize: 16, fontWeight: '700', color: '#051015' },
  card: { backgroundColor: Colors.card, borderRadius: 16, padding: 16 },
  gap16: { height: 16 },
});
