import { useThemeColor } from '@/hooks/use-theme-color';
import { StyleSheet, Text, View } from 'react-native';
import RoundCheck from '../RoundCheck';

export default function DeathSaves() {
  const textColor = useThemeColor({}, 'text');
  const borderColor = useThemeColor({}, 'tint');
  return (
    <View style={styles.container}>
      <Text style={[styles.sectionTitle, { color: textColor }]}>
        Salvaguardas Contra Morte
      </Text>

      <View style={styles.deathChecks}>
        <View style={styles.deathSide}>
          <Text style={styles.emoji}>✅</Text>
          <RoundCheck color="#2ecc71" />
          <RoundCheck color="#2ecc71" />
          <RoundCheck color="#2ecc71" />
        </View>

        <View style={styles.deathSide}>
          <Text style={styles.emoji}>💀</Text>
          <RoundCheck color="#d33" />
          <RoundCheck color="#d33" />
          <RoundCheck color="#d33" />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%' },

  sectionTitle: {
    fontWeight: 'bold',
  },

  deathChecks: {
    alignItems: 'flex-start',
    gap: 10,
    marginTop: 8,
  },

  deathSide: {
    flexDirection: 'row',
    gap: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emoji: {
    fontSize: 24,
    verticalAlign: 'middle',
  },
});
