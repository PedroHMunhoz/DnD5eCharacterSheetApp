import { useThemeColor } from '@/hooks/use-theme-color';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type StatCardProps = {
  label: string;
  value: number;
  mod: number;
  save: number;
};

export function StatCard({ label, value, mod, save }: StatCardProps) {
  const isPositive = mod >= 0;
  const textColor = useThemeColor({}, 'text');
  const borderColor = useThemeColor({}, 'tint');

  return (
    <View style={styles.wrapper}>
      <View style={[styles.square, { borderColor }]}>
        <Text style={[styles.label, , { color: textColor }]}>{label}</Text>
        <Text style={[styles.value, , { color: textColor }]}>{value}</Text>

        <Text style={[styles.modValue, { color: isPositive ? '#2ecc71' : '#e74c3c' }]}>
          {isPositive ? `+${mod}` : mod}
        </Text>

        <View style={styles.saveContainer}>
          <Text style={[styles.saveLabel, , { color: textColor }]}>TR: </Text>
          <Text style={[styles.saveValue, { color: isPositive ? '#2ecc71' : '#e74c3c' }]}>
            {isPositive ? `+${save}` : save}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    margin: 10,
  },
  square: {
    width: 90,
    height: 120,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    paddingTop: 4,
  },
  label: {
    fontSize: 14,
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
  },
  saveContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modValue: {
    fontSize: 26,
    fontWeight: '600',
  },
  saveLabel: {
    fontSize: 12,
  },
  saveValue: {
    fontSize: 16,
    fontWeight: '600',
  },
});
