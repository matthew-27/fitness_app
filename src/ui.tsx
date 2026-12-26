import { createContext, useContext, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, type TextProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowRight, Bookmark } from './icons';
import type { usePage } from './navigation';
import type { usePreferences } from './preferences';
import type { Assessment } from './assessments';

export const blue = '#205AFF';
export const ink = '#101E3A';
export const muted = '#52617A';
export const line = '#E1E7F0';

type Context = ReturnType<typeof usePage> & ReturnType<typeof usePreferences>;
export const AppContext = createContext<Context | null>(null);
export const useApp = () => useContext(AppContext)!;

export function useLayout() {
  const { width: windowWidth, height, fontScale } = useWindowDimensions();
  const { left, right } = useSafeAreaInsets();
  const width = windowWidth - left - right;
  const compact = width < 760 || width / fontScale < 620;
  const inset = width < 360 ? 16 : width < 600 ? 20 : width < 1000 ? 32 : 54;
  const content = Math.min(width - inset * 2, 1160);
  const short = !compact && width >= 960 && height < 930;
  return { width, compact, content, short, fontScale };
}

const families = { 500: 'ManropeMedium', 600: 'ManropeSemi', 700: 'ManropeBold', 800: 'ManropeExtra' };

type LabelProps = TextProps & {
  weight?: keyof typeof families;
  size?: number;
  color?: string;
};

export function Label({ weight = 500, size = 16, color = ink, style, ...props }: LabelProps) {
  const { language } = useApp();
  // Use the system CJK family for its full character set and weight variants.
  const font =
    language === 'zh'
      ? { fontWeight: String(weight) as '500' | '600' | '700' | '800' }
      : { fontFamily: families[weight] };
  return (
    <Text
      {...props}
      accessibilityLanguage={language === 'zh' ? 'zh-Hant' : 'en'}
      style={[font, { fontSize: size, color }, style]}
    />
  );
}

export function PrimaryAction({ children, onPress }: { children: ReactNode; onPress: () => void }) {
  const { compact } = useLayout();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ hovered, pressed }: Interaction) => [
        styles.primary,
        compact && styles.small,
        hovered && { backgroundColor: '#1047E3' },
        pressed && { opacity: 0.8 },
      ]}
    >
      <Label color="white" size={compact ? 15 : 17} weight={700} style={{ flexShrink: 1 }}>
        {children}
      </Label>
      <ArrowRight color="white" size={compact ? 20 : 22} strokeWidth={2.3} />
    </Pressable>
  );
}

export function SaveButton({ item }: { item: Assessment }) {
  const { language, saved, toggleSaved } = useApp();
  const active = saved.includes(item.id);
  const action = language === 'en' ? (active ? 'Unsave' : 'Save') : active ? '取消收藏' : '收藏';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      accessibilityLabel={action + ' ' + item.title[language]}
      hitSlop={4}
      onPress={() => toggleSaved(item.id)}
      style={({ pressed, hovered }: Interaction) => [
        styles.save,
        (pressed || hovered || active) && { backgroundColor: '#F0F5FF' },
      ]}
    >
      <Bookmark size={20} strokeWidth={2} color={active ? blue : ink} fill={active ? blue : 'none'} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  primary: {
    backgroundColor: blue,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    paddingHorizontal: 25,
    paddingVertical: 15,
    minHeight: 56,
    borderRadius: 15,
    boxShadow: '0 4px 8px rgba(28,77,209,0.14)',
  },
  small: { paddingHorizontal: 19, gap: 14, paddingVertical: 12, minHeight: 48, borderRadius: 13 },
  save: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.94)',
  },
});

// React Native Web also supplies hover state to Pressable style callbacks.
export type Interaction = { pressed: boolean; hovered?: boolean };
