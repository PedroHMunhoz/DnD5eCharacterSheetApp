import CharacterCore from '@/components/CharacterCore';
import CharacterHeader from '@/components/CharacterHeader';
import CharacterSideStats from '@/components/CharacterSideStats';
import ProgressBar from '@/components/ProgressBar';
import { CharacterInfo } from '@/src/types/types';
import { ScrollView, StyleSheet, View } from 'react-native';

export default function MainCharacterInformation() {
  const characterInfo: CharacterInfo = {
    currentHP: 42,
    maxHP: 51,
    currentHitDice: 6,
    maxHitDice: 6,
    armorClass: 18,
    speed: 9,
    initiative: 3,
    proficiency: 3,
    avatarImageURL: 'https://placecage.lucidinternets.com/700/600',
  };
  return (
    <ScrollView
      contentContainerStyle={{ padding: 4 }}
      showsVerticalScrollIndicator={true}
    >
      <View style={styles.card}>
        <View style={styles.topRow}>
          <View style={styles.left}>
            <CharacterHeader
              name="Nicolas Burger King"
              classInfo="Paladino 5 / Bruxo 1"
            />
          </View>

          <View style={styles.right}>
            <CharacterSideStats level={6} />
          </View>
        </View>

        <View style={styles.xpContainer}>
          <ProgressBar current={34000} max={48000} />
        </View>

        <CharacterCore characterInfo={characterInfo} />
      </View>
    </ScrollView>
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
