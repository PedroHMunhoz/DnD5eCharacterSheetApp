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
    padding: 16,
  },
});

// import { StatsGrid } from '@/components/StatGrid';
// import { getAbilityScores } from '@/src/services/abilityScoresService';
// import { getCharacterStats } from '@/src/services/characterService';
// import React, { useEffect, useState } from 'react';
// import { ActivityIndicator, SafeAreaView, Text, View } from 'react-native';

// export default function Home() {
//   const [stats, setStats] = useState([]);
//   const [characterName, setCharacterName] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     async function loadData() {
//       try {
//         const result = await getAbilityScores();
//         console.log(result);

//         if (result) {
//           const charData = getCharacterStats(result, 'Worfarn');
//           console.log(charData);
//           setCharacterName(charData.name);
//           setStats(charData.stats);
//         }
//       } catch (error) {
//         console.error(error);
//       } finally {
//         setLoading(false);
//       }
//     }

//     loadData();
//   }, []);

//   if (loading) {
//     return <ActivityIndicator />;
//   }

//   return (
//     <SafeAreaView style={{ flex: 1 }}>
//       <View style={{ padding: 20 }}>
//         <Text style={{ fontSize: 24, fontWeight: 'bold', color: 'white' }}>
//           {characterName}
//         </Text>
//       </View>

//       <StatsGrid data={stats} />
//     </SafeAreaView>
//   );
// }

// // import { Image } from 'expo-image';
// // import { Platform, StyleSheet } from 'react-native';

// // import { HelloWave } from '@/components/hello-wave';
// // import ParallaxScrollView from '@/components/parallax-scroll-view';
// // import { ThemedText } from '@/components/themed-text';
// // import { ThemedView } from '@/components/themed-view';
// // import { Link } from 'expo-router';

// // export default function HomeScreen() {
// //   return (
// //     <ParallaxScrollView
// //       headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
// //       headerImage={
// //         <Image
// //           source={require('@/assets/images/partial-react-logo.png')}
// //           style={styles.reactLogo}
// //         />
// //       }>
// //       <ThemedView style={styles.titleContainer}>
// //         <ThemedText type="title">Welcome!</ThemedText>
// //         <HelloWave />
// //       </ThemedView>
// //       <ThemedView style={styles.stepContainer}>
// //         <ThemedText type="subtitle">Step 1: Try it</ThemedText>
// //         <ThemedText>
// //           Edit <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText> to see changes.
// //           Press{' '}
// //           <ThemedText type="defaultSemiBold">
// //             {Platform.select({
// //               ios: 'cmd + d',
// //               android: 'cmd + m',
// //               web: 'F12',
// //             })}
// //           </ThemedText>{' '}
// //           to open developer tools.
// //         </ThemedText>
// //       </ThemedView>
// //       <ThemedView style={styles.stepContainer}>
// //         <Link href="/modal">
// //           <Link.Trigger>
// //             <ThemedText type="subtitle">Step 2: Explore</ThemedText>
// //           </Link.Trigger>
// //           <Link.Preview />
// //           <Link.Menu>
// //             <Link.MenuAction title="Action" icon="cube" onPress={() => alert('Action pressed')} />
// //             <Link.MenuAction
// //               title="Share"
// //               icon="square.and.arrow.up"
// //               onPress={() => alert('Share pressed')}
// //             />
// //             <Link.Menu title="More" icon="ellipsis">
// //               <Link.MenuAction
// //                 title="Delete"
// //                 icon="trash"
// //                 destructive
// //                 onPress={() => alert('Delete pressed')}
// //               />
// //             </Link.Menu>
// //           </Link.Menu>
// //         </Link>

// //         <ThemedText>
// //           {`Tap the Explore tab to learn more about what's included in this starter app.`}
// //         </ThemedText>
// //       </ThemedView>
// //       <ThemedView style={styles.stepContainer}>
// //         <ThemedText type="subtitle">Step 3: Get a fresh start</ThemedText>
// //         <ThemedText>
// //           {`When you're ready, run `}
// //           <ThemedText type="defaultSemiBold">npm run reset-project</ThemedText> to get a fresh{' '}
// //           <ThemedText type="defaultSemiBold">app</ThemedText> directory. This will move the current{' '}
// //           <ThemedText type="defaultSemiBold">app</ThemedText> to{' '}
// //           <ThemedText type="defaultSemiBold">app-example</ThemedText>.
// //         </ThemedText>
// //       </ThemedView>
// //     </ParallaxScrollView>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   titleContainer: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     gap: 8,
// //   },
// //   stepContainer: {
// //     gap: 8,
// //     marginBottom: 8,
// //   },
// //   reactLogo: {
// //     height: 178,
// //     width: 290,
// //     bottom: 0,
// //     left: 0,
// //     position: 'absolute',
// //   },
// // });
