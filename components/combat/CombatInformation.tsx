import { useThemeColor } from '@/hooks/use-theme-color';
import { StyleSheet, Text, View } from 'react-native';

export default function CombatInformation({
  initiative,
  speed,
  proficiency,
}: {
  initiative: number;
  speed: number;
  proficiency: number;
}) {
  const textColor = useThemeColor({}, 'text');
  const borderColor = useThemeColor({}, 'tint');

  const speedInSquares = speed / 1.5;

  return (
    <View style={styles.container}>
      <View style={[styles.box, { borderColor }]}>
        <Text style={[styles.label, { color: textColor }]}>Iniciativa</Text>
        <Text style={[styles.value, { color: textColor }]}>
          {initiative >= 0 ? `+${initiative}` : initiative}
        </Text>
      </View>

      <View style={[styles.box, { borderColor }]}>
        <Text style={[styles.label, { color: textColor }]}>Deslocamento</Text>
        <Text style={[styles.value, { color: textColor }]}>
          {speed}m / {speedInSquares}q
        </Text>
      </View>

      <View style={[styles.box, { borderColor }]}>
        <Text style={[styles.label, { color: textColor }]}>Proficiência</Text>
        <Text style={[styles.value, { color: textColor }]}>+{proficiency}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },

  box: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,

    paddingVertical: 6,
    paddingHorizontal: 12,

    justifyContent: 'center',
    alignItems: 'center',
    width: 90,
  },

  label: {
    fontSize: 8,
    textTransform: 'uppercase',
    color: '#666',
    textAlign: 'center',
  },

  value: {
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
