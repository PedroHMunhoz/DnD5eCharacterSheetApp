import RoundCheck from '@/components/RoundCheck';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function CharacterCore() {
  const textColor = useThemeColor({}, 'text');
  const borderColor = useThemeColor({}, 'tint');

  const hpAtual = 42;
  const hpMax = 51;

  const dvAtual = 6;
  const dvMax = 6;

  const hpPercent = (hpAtual / hpMax) * 100;
  const dvPercent = (dvAtual / dvMax) * 100;

  return (
    <View style={styles.container}>
      {/* CA */}
      <View style={[styles.acBox, { borderColor }]}>
        <Text style={[styles.acLabel, { color: textColor }]}>CA</Text>
        <Text style={[styles.acNumber, { color: textColor }]}>18</Text>
      </View>

      {/* Avatar */}
      <Image
        source={{ uri: 'https://placecage.lucidinternets.com/300/200' }}
        style={styles.avatar}
      />

      {/* HP */}
      <View style={styles.barContainer}>
        <Text style={[styles.barLabel, { color: textColor }]}>Pontos de Vida</Text>
        <View style={styles.bar}>
          <View style={[styles.fill, { width: `${hpPercent}%` }]} />

          <Text style={styles.barText}>42 / 51</Text>
        </View>
      </View>

      {/* Hit Dice */}
      <View style={styles.barContainer}>
        <Text style={[styles.barLabel, { color: textColor }]}>Dados de Vida</Text>
        <View style={styles.bar}>
          <View style={[styles.fill, { width: `${dvPercent}%` }]} />

          <Text style={styles.barText}>6 / 6</Text>
        </View>
      </View>

      {/* Exhaustion */}
      <View style={styles.exhaustion}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>Exaustão</Text>

        <View style={styles.row}>
          <RoundCheck color="#999" />
          <RoundCheck color="#999" />
          <RoundCheck color="#999" />
          <RoundCheck color="#999" />
          <RoundCheck color="#999" />
          <RoundCheck color="#999" />
        </View>
      </View>

      {/* Death Saves */}
      <View style={styles.deathContainer}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>
          Salvaguardas Contra Morte
        </Text>

        <View style={styles.deathChecks}>
          {/* Falhas */}
          <View style={styles.deathSide}>
            <RoundCheck color="#d33" />
            <RoundCheck color="#d33" />
            <RoundCheck color="#d33" />
          </View>

          {/* Caveira */}
          <Text style={[styles.skull, { color: textColor }]}>☠</Text>

          {/* Sucessos */}
          <View style={styles.deathSide}>
            <RoundCheck color="#2ecc71" />
            <RoundCheck color="#2ecc71" />
            <RoundCheck color="#2ecc71" />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: 30,
    gap: 14,
  },

  acBox: {
    borderWidth: 2,
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
  },

  acNumber: {
    fontSize: 24,
    fontWeight: 'bold',
  },

  acLabel: {
    fontSize: 12,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },

  barContainer: {
    width: '80%',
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
    backgroundColor: '#eee',
  },

  barText: {
    position: 'absolute',
    left: 6,
    fontSize: 12,
    fontWeight: 'bold',
  },

  deathSaves: {
    alignItems: 'center',
  },

  sectionTitle: {
    fontWeight: 'bold',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },

  check: {
    width: 16,
    height: 16,
    borderWidth: 1,
  },

  exhaustion: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },

  deathContainer: {
    alignItems: 'center',
    margin: 5,
  },

  deathChecks: {
    margin: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },

  deathSide: {
    flexDirection: 'row',
    gap: 14,
  },

  skull: {
    fontSize: 42,
    marginHorizontal: 10,
  },
});
