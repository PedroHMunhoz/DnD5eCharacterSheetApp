import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { StyleSheet, Text, View } from 'react-native';

type ProgressBarProps = {
  current: number;
  max: number;
};

export default function ProgressBar({ current, max }: ProgressBarProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const percentage = Math.min(current / max, 1) * 100;

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: theme.text }]}>
        {current}/{max}
      </Text>
      <View style={[styles.barBackground, { backgroundColor: theme.icon }]}>
        <View
          style={[
            styles.barFill,
            {
              width: `${percentage}%`,
              backgroundColor: theme.tint,
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: 10,
  },

  barBackground: {
    height: 10,
    borderRadius: 6,
    overflow: 'hidden',
  },

  barFill: {
    height: '100%',
  },

  label: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: 2,
  },
});
