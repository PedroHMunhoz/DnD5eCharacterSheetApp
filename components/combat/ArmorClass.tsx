import { useThemeColor } from '@/hooks/use-theme-color';
import { StyleSheet, Text, View } from 'react-native';

export default function ArmorClass({ armorClass }: { armorClass: number }) {
  const textColor = useThemeColor({}, 'text');
  const borderColor = useThemeColor({}, 'tint');
  return (
    <View style={[styles.acBox, { borderColor }]}>
      <Text style={[styles.acLabel, { color: textColor }]}>CA</Text>
      <Text style={[styles.acNumber, { color: textColor }]}>{armorClass}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  acBox: {
    borderWidth: 2,
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  acNumber: {
    fontSize: 24,
    fontWeight: 'bold',
  },

  acLabel: {
    fontSize: 12,
  },
});
