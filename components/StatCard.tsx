import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type StatCardProps = {
  label: string;
  value: number;
  mod: number;
};

export function StatCard({ label, value, mod }: StatCardProps) {
  const isPositive = mod >= 0;
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const dynamicStyles = {
    square: {
      backgroundColor: isDark ? '#1c1c1e' : '#ffffff',
      borderColor: isDark ? '#444' : '#333',
    },
    label: {
      color: isDark ? '#ffffff' : '#000000',
    },
    value: {
      color: isDark ? '#ffffff' : '#000000',
    },
    modLabel: {
      color: isDark ? '#cccccc' : '#555555',
    },
  };

  return (
    <View style={styles.wrapper}>
      <View style={[styles.square, dynamicStyles.square]}>
        <Text style={[styles.label, dynamicStyles.label]}>{label}</Text>
        <Text style={[styles.value, dynamicStyles.value]}>{value}</Text>
      </View>

      <View style={styles.modContainer}>
        <Text style={[styles.modLabel, dynamicStyles.modLabel]}>Mod: </Text>
        <Text style={[styles.modValue, { color: isPositive ? '#2ecc71' : '#e74c3c' }]}>
          {isPositive ? `+${mod}` : mod}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    margin: 8,
  },
  square: {
    width: 80,
    height: 90,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    paddingTop: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  value: {
    fontSize: 26,
    fontWeight: 'bold',
  },
  modContainer: {
    flexDirection: 'row',
    marginTop: 6,
  },
  modLabel: {
    fontSize: 14,
  },
  modValue: {
    fontSize: 14,
    fontWeight: '600',
  },
});
