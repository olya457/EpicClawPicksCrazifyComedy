import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import RootStack from './src/navigation/RootStack';


const navTheme = {
...DefaultTheme,
colors: { ...DefaultTheme.colors, background: '#0B0D13' },
};


export default function App() {
return (
<NavigationContainer theme={navTheme}>
<StatusBar barStyle="light-content" />
<RootStack />
</NavigationContainer>
);
}