import { useThemeColor } from '@/hooks/use-theme-color';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
  activeScreen: number;
  onChange: (tab: number) => void;
};

export function TopNavBar({ activeScreen, onChange }: Props) {
  const background = useThemeColor({}, 'background');
  const text = useThemeColor({}, 'text');
  const border = useThemeColor({}, 'border');
  const tint = useThemeColor({}, 'tint');

  const tabs = [1, 2, 3, 4, 5, 6, 7];

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: background, borderBottomColor: border },
      ]}
    >
      {tabs.map((tab) => {
        const isActive = activeScreen === tab;

        return (
          <TouchableOpacity
            key={tab}
            style={[
              styles.button,
              {
                borderColor: border,
                backgroundColor: isActive ? tint : 'transparent',
              },
            ]}
            onPress={() => onChange(tab)}
          >
            <Text
              style={[
                styles.text,
                {
                  color: isActive ? background : text,
                },
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 8,
    borderBottomWidth: 1,
  },

  button: {
    width: 36,
    height: 36,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  text: {
    fontSize: 16,
    fontWeight: '600',
  },
});
