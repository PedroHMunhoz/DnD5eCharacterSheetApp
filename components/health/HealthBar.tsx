import { useThemeColor } from '@/hooks/use-theme-color';
import { StyleSheet, Text, View } from 'react-native';

export default function HealthBar({
  maxHP,
  currentHP,
}: {
  maxHP: number;
  currentHP: number;
}) {
  const textColor = useThemeColor({}, 'text');
  const hpPercent = (currentHP / maxHP) * 100;

  return (
    <View style={styles.container}>
      <Text style={[styles.barLabel, { color: textColor }]}>Pontos de Vida</Text>
      <View style={styles.bar}>
        <View style={[styles.fill, { width: `${hpPercent}%` }]} />

        <Text style={styles.barText}>
          {currentHP} / {maxHP}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },

  barLabel: {
    marginBottom: 4,
  },

  bar: {
    height: 30,
    backgroundColor: '#999',
    borderRadius: 10,
    overflow: 'hidden',
    justifyContent: 'center',
  },

  fill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: '#00ac00',
  },

  barText: {
    position: 'absolute',
    left: 6,
    fontSize: 14,
    fontWeight: 'bold',
    color: 'white',
  },
});
