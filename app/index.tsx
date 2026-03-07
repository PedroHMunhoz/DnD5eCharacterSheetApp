import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { TopNavBar } from '@/components/TopNavBar';

import AdditionalCharacterInformationScreen from '@/components/pages/AdditionalCharacterInformationScreen';
import FeaturesScreen from '@/components/pages/FeaturesScreen';
import InventoryScreen from '@/components/pages/InventoryScreen';
import MainCharacterInformation from '@/components/pages/MainCharacterInformation';
import PersonalInformationScreen from '@/components/pages/PersonalInformationScreen';
import SpellsScreen from '@/components/pages/SpellsScreen';
import StatsScreen from '@/components/pages/StatsScreen';

import { useThemeColor } from '@/hooks/use-theme-color';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const [activeScreen, setActiveScreen] = useState(1);
  const background = useThemeColor({}, 'background');

  const renderScreen = () => {
    switch (activeScreen) {
      case 1:
        return <MainCharacterInformation />;
      case 2:
        return <StatsScreen />;
      case 3:
        return <InventoryScreen />;
      case 4:
        return <FeaturesScreen />;
      case 5:
        return <SpellsScreen />;
      case 6:
        return <AdditionalCharacterInformationScreen />;
      case 7:
        return <PersonalInformationScreen />;
      default:
        return null;
    }
  };

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1 }}>
      <View style={[styles.container, { backgroundColor: background }]}>
        <TopNavBar activeScreen={activeScreen} onChange={setActiveScreen} />

        <View style={styles.pageContainer}>{renderScreen()}</View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  pageContainer: {
    flex: 1,
    padding: 0,
  },
});
