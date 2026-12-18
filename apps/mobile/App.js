import './global.css';
import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import { colors } from '@trimify/design-tokens';

export default function App() {
  return (
    <View
      className="flex-1 items-center justify-center px-8"
      style={{ backgroundColor: colors.surface }}
    >
      <Text
        className="mb-3 text-sm font-bold uppercase tracking-[3px]"
        style={{ color: colors.brand }}
      >
        Beauty, booked simply
      </Text>
      <Text
        className="text-center text-4xl font-bold"
        style={{ color: colors.ink }}
      >
        Welcome to Trimify
      </Text>
      <Text
        className="mt-3 text-center text-base"
        style={{ color: colors.muted }}
      >
        Discover salons and book a time that works for you.
      </Text>
      <StatusBar style="dark" />
    </View>
  );
}
