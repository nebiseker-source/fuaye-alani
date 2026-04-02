import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import PlayDetailScreen from '../screens/PlayDetailScreen';

export type RootStackParamList = {
  Home: undefined;
  PlayDetail: { playId: string, title: string, posterUrl: string, rating: number };
  Ticket: { playId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator 
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#0a0a0a' },
        animation: 'slide_from_right'
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="PlayDetail" component={PlayDetailScreen} />
      {/* Gelecekte eklenecek: TicketScreen */}
    </Stack.Navigator>
  );
}
