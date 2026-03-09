import { Stat } from '@/src/types/characterStats';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { StatCard } from './StatCard';

export function StatsGrid({ stats }: { stats: Stat[] }) {
  const statLabels = ['FOR', 'DES', 'CON', 'INT', 'SAB', 'CAR'];

  return (
    <View style={styles.grid}>
      {stats.map((item, index) => (
        <StatCard
          key={index}
          label={statLabels[index]}
          value={item.value}
          mod={item.mod}
          save={item.save}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
});
