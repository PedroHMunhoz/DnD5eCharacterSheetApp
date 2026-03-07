import { useThemeColor } from '@/hooks/use-theme-color';
import { StyleSheet, Text, View } from 'react-native';
import RoundCheck from '../RoundCheck';

export default function Exhaustion() {
  const textColor = useThemeColor({}, 'text');
  return (
    <View style={styles.container}>
      <Text style={[styles.sectionTitle, { color: textColor }]}>Exaustão</Text>

      <View style={styles.row}>
        <RoundCheck color="#999" />
        <RoundCheck color="#999" />
        <RoundCheck color="#999" />
        <RoundCheck color="#999" />
        <RoundCheck color="#999" />
        <RoundCheck color="#999" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  sectionTitle: {
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
    marginTop: 8,
  },
});
