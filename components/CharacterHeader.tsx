import { useThemeColor } from '@/hooks/use-theme-color';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
  name: string;
  classInfo: string;
};

export default function CharacterHeader({ name, classInfo }: Props) {
  const textColor = useThemeColor({}, 'text');
  const borderColor = useThemeColor({}, 'icon');

  return (
    <View style={styles.container}>
      <Text style={[styles.name, { color: textColor }]}>{name}</Text>
      <Text style={[styles.classInfo, { color: textColor }]}>{classInfo}</Text>

      <View style={styles.restRow}>
        <TouchableOpacity>
          <View style={[styles.restBox, { borderColor }]}>
            <Text style={{ color: textColor }}>DC</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity>
          <View style={[styles.restBox, { borderColor }]}>
            <Text style={{ color: textColor }}>DL</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-start',
  },

  name: {
    fontSize: 18,
    fontWeight: '600',
    marginVertical: 5,
  },

  classInfo: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 12,
  },

  restRow: {
    flexDirection: 'row',
    gap: 10,
  },

  restBox: {
    borderWidth: 2,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
});
