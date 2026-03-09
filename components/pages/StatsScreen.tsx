import { useThemeColor } from '@/hooks/use-theme-color';
import { getAbilityScores } from '@/src/services/abilityScoresService';
import { getCharacterSkills, getCharacterStats } from '@/src/services/characterService';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatsGrid } from '../StatGrid';
import SkillsList from '../skills/SkillList';

export default function StatsScreen() {
  const textColor = useThemeColor({}, 'text');

  const [stats, setStats] = useState([]);
  const [characterSkills, setCharacterSkills] = useState([]);
  const [characterName, setCharacterName] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const result = await getAbilityScores();

        if (result) {
          const charData = getCharacterStats(result, 'Eyleen');
          const charSkills = getCharacterSkills(result, 'Eyleen');
          setCharacterName(charData.name);
          setStats(charData.stats);
          setCharacterSkills(charSkills?.skills);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) {
    return <ActivityIndicator />;
  }

  return (
    <ScrollView
      contentContainerStyle={{ padding: 4 }}
      showsVerticalScrollIndicator={true}
    >
      <View style={styles.card}>
        <StatsGrid stats={stats}></StatsGrid>

        <View style={styles.skillsContainer}>
          <Text style={[styles.skillsTitle, { color: textColor }]}>Perícias</Text>
          <SkillsList skills={characterSkills}></SkillsList>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 8,
  },

  skillsContainer: {
    marginTop: 15,
    width: '100%',
    backgroundColor: '#9e9175',
  },
  skillsTitle: {
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'white',
  },
});
