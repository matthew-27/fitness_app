import type { Interaction } from './ui';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Bookmark, ClipboardList, House } from './icons';
import Svg, { Path } from 'react-native-svg';
import { blue, ink, Label, line, muted, useApp, useLayout } from './ui';

export const tabs = {
  home: { en: 'Home', zh: '首頁', icon: House },
  assessments: { en: 'Assessments', zh: '體能評估', icon: ClipboardList },
  saved: { en: 'Saved', zh: '收藏', icon: Bookmark },
};

export function NavigationBar() {
  const { tab, guide, go, language } = useApp();
  const { compact, width } = useLayout();
  return (
    <View style={compact ? s.bottom : [s.tabs, { gap: width < 940 ? 16 : 36 }]}>
      {(['home', 'assessments', 'saved'] as const).map((name) => {
        const Icon = tabs[name].icon;
        const active = tab === name;
        const tint = active ? blue : muted;
        return (
          <Pressable
            key={name}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onPress={() => {
              if (!active || guide) go(name);
            }}
            style={({ pressed, hovered }: Interaction) => [
              s.tab,
              compact ? s.smallTab : s.wideTab,
              (hovered || pressed) && { opacity: 0.72 },
            ]}
          >
            <Icon size={compact ? 22 : 19} color={tint} strokeWidth={active ? 2.4 : 2} />
            <Label weight={700} color={tint} size={compact ? 12 : 15}>
              {tabs[name][language]}
            </Label>
            {!compact && active && <View style={s.active} />}
          </Pressable>
        );
      })}
    </View>
  );
}

export function Header() {
  const { go, language, setLanguage } = useApp();
  const { compact, content, short } = useLayout();
  return (
    <View style={[s.header, { width: content, minHeight: compact ? 72 : short ? 76 : 88 }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={'Stride ' + tabs.home[language]}
        onPress={() => go('home')}
        style={s.brand}
      >
        <Svg width={compact ? 34 : 40} height={compact ? 31 : 36} viewBox="0 0 44 38">
          <Path fill={blue} d="M3 24 14 6Q16 3 20 3H43L37 12H21L14 24Z" />
          <Path fill={blue} d="M1 35 7 26H23L30 14H41L30 32Q28 35 24 35Z" />
        </Svg>
        <Text maxFontSizeMultiplier={1.15} style={[s.brandText, { fontSize: compact ? 26 : 30 }]}>
          Stride
        </Text>
      </Pressable>
      {!compact && <NavigationBar />}
      <View style={s.language}>
        {(['en', 'zh'] as const).map((code) => (
          <Pressable
            key={code}
            onPress={() => setLanguage(code)}
            accessibilityRole="button"
            accessibilityLabel={code === 'en' ? 'English' : '繁體中文'}
            accessibilityState={{ selected: code === language }}
            hitSlop={{ top: 6, bottom: 6 }}
            style={({ pressed, hovered }: Interaction) => [
              s.langButton,
              language === code && s.selected,
              (pressed || hovered) && { opacity: 0.75 },
            ]}
          >
            <Text
              maxFontSizeMultiplier={1.2}
              style={{ fontWeight: '700', fontSize: 14, color: language === code ? blue : muted }}
            >
              {code === 'en' ? 'EN' : '繁中'}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  header: {
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: { minHeight: 44, flexDirection: 'row', gap: 7, alignItems: 'center' },
  brandText: { color: ink, fontFamily: 'ManropeExtra', letterSpacing: -1.4 },
  language: { borderRadius: 22, padding: 4, flexDirection: 'row', backgroundColor: '#F0F3F8' },
  langButton: {
    paddingHorizontal: 12,
    minHeight: 32,
    minWidth: 48,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selected: { backgroundColor: 'white', boxShadow: '0 1px 4px rgba(15,44,85,0.13)' },
  tabs: { flexDirection: 'row', alignSelf: 'stretch' },
  bottom: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderColor: line,
    minHeight: 65,
    backgroundColor: 'white',
  },
  tab: { alignItems: 'center', justifyContent: 'center' },
  wideTab: { flexDirection: 'row', gap: 8, paddingHorizontal: 4 },
  smallTab: { flex: 1, gap: 4, paddingVertical: 9 },
  active: {
    position: 'absolute',
    bottom: 0,
    height: 3,
    width: '100%',
    borderRadius: 4,
    backgroundColor: blue,
  },
});
