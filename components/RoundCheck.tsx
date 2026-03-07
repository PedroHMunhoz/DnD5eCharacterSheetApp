import { useThemeColor } from '@/hooks/use-theme-color';
import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';

export default function RoundCheck({ color }: { color: string }) {
  const borderColor = useThemeColor({}, 'tint');
  const [active, setActive] = useState(false);

  return (
    <Pressable
      onPress={() => setActive(!active)}
      style={[
        styles.circle,
        active && { backgroundColor: color, borderColor: color },
        { borderColor },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  circle: {
    width: 24,
    height: 24,
    borderRadius: 20,
    borderWidth: 2,
  },
});
