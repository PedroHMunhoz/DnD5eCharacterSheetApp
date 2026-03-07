import { useThemeColor } from '@/hooks/use-theme-color';
import { StyleSheet, Text, View } from 'react-native';

export default function PersonalInformationScreen() {
  const background = useThemeColor({}, 'background');
  const text = useThemeColor({}, 'text');
  return (
    <View style={[styles.container, { backgroundColor: background }]}>
      <Text style={[styles.text, { color: text }]}>Informações Pessoais</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },

  text: {
    fontSize: 22,
    fontWeight: 'bold',
  },
});
