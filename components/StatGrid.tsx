import React from 'react';
import { FlatList } from 'react-native';
import { StatCard } from './StatCard';

type Stat = {
  _id: string;
  value: number;
  mod: number;
};

type StatsGridProps = {
  data: Stat[];
};

export function StatsGrid({ data }: StatsGridProps) {
  const numColumns = 1;

  const statLabels = [
    'Força',
    'Destreza',
    'Constituição',
    'Inteligência',
    'Sabedoria',
    'Carisma',
  ];

  return (
    <FlatList
      data={data}
      key={numColumns}
      keyExtractor={(item, index) => item._id}
      numColumns={numColumns}
      renderItem={({ item, index }) => (
        <StatCard label={statLabels[index]} value={item.value} mod={item.mod} />
      )}
      contentContainerStyle={{ alignItems: 'flex-start' }}
    />
  );
}
