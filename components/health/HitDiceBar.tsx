import { useThemeColor } from '@/hooks/use-theme-color';
import { StyleSheet, Text, View } from 'react-native';

export default function HitDiceBar({
  maxHitDice,
  currentHitDice,
}: {
  maxHitDice: number;
  currentHitDice: number;
}) {
  const textColor = useThemeColor({}, 'text');
  const hitDicePercent = (currentHitDice / maxHitDice) * 100;

  return (
    <View style={styles.barContainer}>
      <Text style={[styles.barLabel, { color: textColor }]}>Dados de Vida</Text>
      <View style={styles.bar}>
        <View style={[styles.fill, { width: `${hitDicePercent}%` }]} />

        <Text style={styles.barText}>
          {currentHitDice} / {maxHitDice}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  barContainer: {
    width: '100%',
  },

  barLabel: {
    marginBottom: 4,
  },

  bar: {
    height: 20,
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
    backgroundColor: '#ac0420',
  },

  barText: {
    position: 'absolute',
    left: 6,
    fontSize: 12,
    fontWeight: 'bold',
    color: 'white',
  },
});
