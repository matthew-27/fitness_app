import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { Manrope_500Medium } from '@expo-google-fonts/manrope/500Medium';
import { Manrope_600SemiBold } from '@expo-google-fonts/manrope/600SemiBold';
import { Manrope_700Bold } from '@expo-google-fonts/manrope/700Bold';
import { Manrope_800ExtraBold } from '@expo-google-fonts/manrope/800ExtraBold';
import { AppContext, blue, line, useLayout } from './src/ui';
import { usePreferences } from './src/preferences';
import { usePage } from './src/navigation';
import { Header, NavigationBar, tabs } from './src/NavigationBar';
import { Hero } from './src/Hero';
import { Catalogue } from './src/Catalogue';
import { Guide } from './src/Guide';
import type { Category } from './src/assessments';

function Screens() {
  const prefs = usePreferences();
  const page = usePage();
  const { guide, tab } = page;
  const { content, compact, short } = useLayout();
  const [filter, setFilter] = useState<Category | 'all'>('all');
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const previousOffset = useRef(0);
  const [loaded, error] = useFonts({
    ManropeMedium: Manrope_500Medium,
    ManropeSemi: Manrope_600SemiBold,
    ManropeBold: Manrope_700Bold,
    ManropeExtra: Manrope_800ExtraBold,
  });

  useEffect(() => {
    if (tab !== 'assessments') setFilter('all');
    previousOffset.current = 0;
  }, [tab]);

  useEffect(() => {
    if (Platform.OS === 'web') {
      document.documentElement.lang = prefs.language === 'zh' ? 'zh-Hant' : 'en';
      document.title = (guide?.title ?? tabs[tab])[prefs.language] + ' · Stride';
    }
  }, [guide, tab, prefs.language]);

  if (!prefs.ready || (!loaded && !error)) return <ActivityIndicator style={{ flex: 1 }} color={blue} />;

  return (
    <AppContext.Provider value={{ ...page, ...prefs }}>
      <View style={!compact && styles.divider}>
        <Header />
      </View>
      <ScrollView
        key={guide?.id ?? tab}
        ref={scroll}
        contentContainerStyle={styles.scroll}
        onLayout={() => {
          if (!guide) scroll.current?.scrollTo({ y: previousOffset.current, animated: false });
        }}
        onScroll={(event) => {
          if (!guide) previousOffset.current = event.nativeEvent.contentOffset.y;
        }}
        scrollEventThrottle={32}
      >
        <View style={{ width: content, paddingTop: compact ? 0 : short ? 20 : 26, paddingBottom: 42 }}>
          {guide ? (
            <Guide item={guide} />
          ) : (
            <>
              {tab === 'home' && <Hero />}
              <Catalogue filter={filter} onFilter={setFilter} />
            </>
          )}
        </View>
      </ScrollView>
      {compact && <NavigationBar />}
    </AppContext.Provider>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.root}>
        <StatusBar style="dark" />
        <Screens />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: 'white' },
  divider: { borderBottomColor: line, borderBottomWidth: 1 },
  scroll: { alignItems: 'center' },
});
