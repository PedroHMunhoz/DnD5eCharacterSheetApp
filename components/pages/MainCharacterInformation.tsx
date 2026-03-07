import CharacterCore from '@/components/CharacterCore';
import CharacterHeader from '@/components/CharacterHeader';
import CharacterSideStats from '@/components/CharacterSideStats';
import ProgressBar from '@/components/ProgressBar';
import { useThemeColor } from '@/hooks/use-theme-color';
import { StyleSheet, View } from 'react-native';

export default function MainCharacterInformation() {
  const background = useThemeColor({}, 'background');
  const text = useThemeColor({}, 'text');
  return (
    <View style={styles.card}>
      {/* LINHA SUPERIOR */}
      <View style={styles.topRow}>
        {/* ESQUERDA */}
        <View style={styles.left}>
          <CharacterHeader name="Nicolas" classInfo="Paladino 5 / Bruxo 1" />
        </View>

        {/* DIREITA */}
        <View style={styles.right}>
          <CharacterSideStats level={6} />
        </View>
      </View>

      <View style={styles.xpContainer}>
        <ProgressBar current={34000} max={48000} />
      </View>

      <CharacterCore />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 10,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  left: {
    flex: 1,
  },

  right: {
    width: 90,
    alignItems: 'center',
    gap: 6,
  },
  xpContainer: {
    marginTop: 10,
    alignItems: 'center',
  },
});
