import { useThemeColor } from '@/hooks/use-theme-color';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function CharacterSideStats({ level }: { level: number }) {
  const textColor = useThemeColor({}, 'text');
  const borderColor = useThemeColor({}, 'icon');
  const [inspiration, setInspiration] = useState(false);

  return (
    <View style={styles.container}>
      {/* Inspiração */}
      <Pressable
        style={[styles.checkbox, inspiration && styles.checkboxActive, { borderColor }]}
        onPress={() => setInspiration(!inspiration)}
      />

      <Text style={[styles.label, { color: textColor }]}>Inspiração</Text>

      {/* Level */}
      <View style={[styles.levelBox, { borderColor }]}>
        <Text style={[styles.levelLabel, { color: textColor }]}>Nível</Text>
        <Text style={[styles.levelNumber, { color: textColor }]}>{level}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 8,
  },

  checkbox: {
    width: 26,
    height: 26,
    borderWidth: 2,
    borderRadius: 4,
  },

  checkboxActive: {
    backgroundColor: '#4CAF50',
  },

  label: {
    fontSize: 12,
  },

  levelBox: {
    marginTop: 10,
    width: 60,
    height: 60,
    borderWidth: 2,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  levelNumber: {
    fontSize: 22,
    fontWeight: 'bold',
  },

  levelLabel: {
    fontSize: 10,
  },
});
