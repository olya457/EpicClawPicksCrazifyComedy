import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';

import LoaderScreen from '../screens/LoaderScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import MainScreen from '../screens/MainScreen';
import StartGameScreen from '../screens/StartGameScreen';
import JokeJournalScreen from '../screens/JokeJournalScreen';
import FolderScreen from '../screens/FolderScreen';
import AboutScreen from '../screens/AboutScreen';
import SettingsScreen from '../screens/SettingsScreen';
import RandomCategoryScreen from '../screens/RandomCategoryScreen';
import RatingScreen from '../screens/RatingScreen';
import ResultScreen from '../screens/ResultScreen';

import { JournalProvider } from '../store/journalStore';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootStack() {
  return (
    <JournalProvider>
      <Stack.Navigator initialRouteName="Loader" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Loader" component={LoaderScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Main" component={MainScreen} />
        <Stack.Screen name="StartGame" component={StartGameScreen} />
        <Stack.Screen name="JokeJournal" component={JokeJournalScreen} />
        <Stack.Screen name="Folder" component={FolderScreen} />
        <Stack.Screen name="About" component={AboutScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="RandomCategory" component={RandomCategoryScreen} />
        <Stack.Screen name="Rating" component={RatingScreen} />
        <Stack.Screen name="Result" component={ResultScreen} />
      </Stack.Navigator>
    </JournalProvider>
  );
}
