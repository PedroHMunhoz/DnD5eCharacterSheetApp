import { useThemeColor } from '@/hooks/use-theme-color';
import { Skill } from '@/src/types/characterSkills';
import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

type SkillsListProps = {
  skills: Skill[];
};

type ParsedSkill = {
  name: string;
  total: number;
  passive: number;
  proficient: boolean;
};

export default function SkillsList({ skills }: SkillsListProps) {
  const parsedSkills = useMemo(() => {
    return [...skills]
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((skill) => ({
        name: skill.name,
        total: skill.total,
        passive: 10 + skill.total,
        proficient: skill.proficient,
      }));
  }, [skills]);

  return (
    <View>
      {parsedSkills.map((item) => (
        <SkillRow key={item.name} item={item} />
      ))}
    </View>
  );
}

type SkillRowProps = {
  item: ParsedSkill;
};

function SkillRow({ item }: SkillRowProps) {
  const textColor = useThemeColor({}, 'text');

  return (
    <View style={styles.row}>
      <View style={styles.nameContainer}>
        {item.proficient && (
          <Text style={[styles.proficiency, { color: textColor }]}>●</Text>
        )}

        <Text style={[styles.name, { color: textColor }]}>{item.name}</Text>
      </View>

      <Text style={[styles.total, { color: textColor }]}>
        {item.total >= 0 ? `+${item.total}` : item.total}
      </Text>

      <Text style={[styles.passive, { color: textColor }]}>{item.passive}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
  },

  nameContainer: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
  },

  proficiency: {
    marginRight: 6,
    fontSize: 12,
  },

  name: {
    fontSize: 14,
  },

  total: {
    flex: 1,
    textAlign: 'right',
    fontSize: 14,
    fontWeight: '600',
  },

  passive: {
    flex: 1,
    textAlign: 'right',
    fontSize: 14,
    fontWeight: 'bold',
  },

  separator: {
    height: 1,
    backgroundColor: '#e5e5e5',
  },
});
