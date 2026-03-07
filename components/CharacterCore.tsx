import { CharacterInfo } from '@/src/types/types';
import { StyleSheet, View } from 'react-native';
import Avatar from './avatar/Avatar';
import ArmorClass from './combat/ArmorClass';
import CombatInformation from './combat/CombatInformation';
import DeathSaves from './health/DeathSaves';
import Exhaustion from './health/Exhaustion';
import HealthBar from './health/HealthBar';
import HitDiceBar from './health/HitDiceBar';

export default function CharacterCore({
  characterInfo,
}: {
  characterInfo: CharacterInfo;
}) {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.armorClassWrapper}>
          <ArmorClass armorClass={characterInfo.armorClass} />
        </View>

        <Avatar avatarImageURL={characterInfo.avatarImageURL} />

        <CombatInformation
          initiative={characterInfo.initiative}
          speed={characterInfo.speed}
          proficiency={characterInfo.proficiency}
        />
      </View>

      <HealthBar currentHP={characterInfo.currentHP} maxHP={characterInfo.maxHP} />

      <HitDiceBar
        currentHitDice={characterInfo.currentHitDice}
        maxHitDice={characterInfo.maxHitDice}
      />

      <Exhaustion />

      <DeathSaves />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 30,
    gap: 14,
    backgroundColor: '#9e9175',
    padding: 10,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  armorClassWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
