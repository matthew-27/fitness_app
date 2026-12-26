import type { Interaction } from './ui';
import { Image, Pressable, StyleSheet, View, type ImageSourcePropType } from 'react-native';
import { ArrowRight, Bookmark, ChevronRight, Clock3, Footprints, ListChecks, Repeat2 } from './icons';
import { assessments, categories, type Assessment, type Category } from './assessments';
import { blue, ink, Label, muted, PrimaryAction, SaveButton, useApp, useLayout } from './ui';

const pictures: Record<string, ImageSourcePropType> = {
  chair: require('../assets/chair.jpg'),
  walk2: require('../assets/walk2.jpg'),
  stages: require('../assets/stages.jpg'),
  tug: require('../assets/tug.jpg'),
  berg: require('../assets/berg.jpg'),
  square: require('../assets/square.jpg'),
  walk6: require('../assets/walk6.jpg'),
  'dual-tug': require('../assets/dual-tug.jpg'),
  'dual-square': require('../assets/dual-square.jpg'),
};

const colors: Record<Category, string> = {
  strength: '#C5531A',
  endurance: '#087D67',
  mobility: '#1B61C8',
  balance: '#7842BF',
  dual: '#B63E67',
};

export function Picture({ item }: { item: Assessment }) {
  const { short } = useLayout();
  return (
    <View style={[s.image, short && { aspectRatio: 2.08 }]}>
      <Image source={pictures[item.id]} style={{ width: '100%', height: '100%' }} accessible={false} />
    </View>
  );
}

export function Metadata({ item }: { item: Assessment }) {
  const { language } = useApp();
  const { compact } = useLayout();
  const color = colors[item.category];
  const FormatIcon = item.id.includes('square')
    ? Repeat2
    : item.id.includes('tug')
      ? Footprints
      : item.id === 'berg'
        ? ListChecks
        : Clock3;
  return (
    <View style={s.info}>
      <Label size={compact ? 12 : 14} weight={700} color={color}>
        {categories[item.category][language]}
      </Label>
      <View style={s.dot} />
      <View style={s.metric}>
        <FormatIcon color={muted} size={compact ? 14 : 16} />
        <Label size={compact ? 12 : 14} weight={600} color={muted}>
          {item.format[language]}
        </Label>
      </View>
    </View>
  );
}

function Card({ item, width }: { item: Assessment; width: number }) {
  const { language, go, tab } = useApp();
  const { compact, fontScale, short } = useLayout();
  const row = compact && width < 555 && fontScale < 1.5;
  const tiny = width < 350;
  const title = item.title[language];
  const summary = [title, categories[item.category][language], item.format[language]].join(', ');
  return (
    <View style={[s.card, { width, borderRadius: row ? 16 : 20 }]}>
      <Pressable
        accessibilityLabel={summary}
        accessibilityRole="button"
        onPress={() => go(tab, item)}
        style={({ pressed, hovered }: Interaction) => [
          s.open,
          row && s.row,
          hovered && s.hovered,
          pressed && { opacity: 0.75 },
        ]}
      >
        <View
          style={
            row
              ? { width: tiny ? 76 : 100, height: tiny ? 90 : 100, borderRadius: 12, overflow: 'hidden' }
              : null
          }
        >
          {row ? (
            <Image source={pictures[item.id]} accessible={false} style={{ width: '100%', height: '100%' }} />
          ) : (
            <Picture item={item} />
          )}
        </View>
        <View
          style={
            row
              ? [s.rowDetails, { paddingRight: tiny ? 31 : 34 }]
              : [s.details, short && { paddingVertical: 15 }, width < 320 && { padding: 14 }]
          }
        >
          <View style={s.copy}>
            <Label
              size={row ? 16 : width < 320 ? 18 : 20}
              weight={800}
              style={{ letterSpacing: language === 'zh' ? 0 : -0.48 }}
            >
              {title}
            </Label>
            <Metadata item={item} />
          </View>
          {!row && <ChevronRight size={21} color={muted} />}
        </View>
      </Pressable>
      <View style={row ? s.sideSave : s.topSave}>
        <SaveButton item={item} />
      </View>
    </View>
  );
}

export function Catalogue({
  filter,
  onFilter,
}: {
  filter: Category | 'all';
  onFilter: (c: Category | 'all') => void;
}) {
  const { tab, go, language, saved } = useApp();
  const { content, compact, short } = useLayout();
  const home = tab === 'home';
  const en = language === 'en';
  const title = home
    ? en
      ? 'Quick start'
      : '快速開始'
    : tab === 'saved'
      ? en
        ? 'Saved assessments'
        : '我的收藏'
      : en
        ? 'Physical assessments'
        : '體能評估';
  const items = home
    ? assessments.slice(0, 3)
    : tab === 'saved'
      ? assessments.filter((item) => saved.includes(item.id))
      : assessments.filter((item) => filter === 'all' || item.category === filter);
  const gap = compact ? 14 : 24;
  const columns = content < 555 ? 1 : content < 840 ? 2 : 3;
  const width = Math.floor((content - (columns - 1) * gap) / columns);
  const filters: (Category | 'all')[] = ['all', ...(Object.keys(categories) as Category[])];
  return (
    <View
      style={{
        gap: compact ? 14 : short ? 16 : 22,
        marginTop: home ? (compact ? 22 : short ? 22 : 36) : compact ? 16 : 32,
      }}
    >
      <View style={s.section}>
        <Label
          accessibilityRole="header"
          size={home ? (compact ? 23 : 30) : compact ? 28 : 38}
          weight={800}
          style={{ flexShrink: 1, letterSpacing: en ? -0.85 : 0 }}
        >
          {title}
        </Label>
        {home && (
          <Pressable
            accessibilityRole="button"
            onPress={() => go('assessments')}
            style={({ pressed, hovered }: Interaction) => [s.all, (pressed || hovered) && { opacity: 0.7 }]}
          >
            <Label color={blue} size={compact ? 14 : 16} weight={700}>
              {en ? 'View all' : '查看全部'}
            </Label>
            <ArrowRight size={compact ? 17 : 19} color={blue} strokeWidth={2.3} />
          </Pressable>
        )}
      </View>
      {tab === 'assessments' && (
        <View style={s.filters}>
          {filters.map((category) => {
            const active = filter === category;
            const name = category === 'all' ? (en ? 'All' : '全部') : categories[category][language];
            return (
              <Pressable
                key={category}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                onPress={() => onFilter(category)}
                style={({ pressed, hovered }: Interaction) => [
                  s.filter,
                  active && s.current,
                  (pressed || hovered) && { opacity: 0.8 },
                ]}
              >
                <Label size={14} weight={700} color={active ? 'white' : ink}>
                  {name}
                </Label>
              </Pressable>
            );
          })}
        </View>
      )}
      <View style={[s.grid, { gap }]}>
        {items.map((item) => (
          <Card key={item.id} item={item} width={width} />
        ))}
      </View>
      {items.length === 0 && (
        <View style={s.empty}>
          <Bookmark size={40} color={blue} strokeWidth={1.6} />
          <Label size={22} weight={800}>
            {en ? 'No saved assessments yet' : '還沒有收藏'}
          </Label>
          <Label style={{ textAlign: 'center', maxWidth: 340, lineHeight: 24 }} color={muted}>
            {en
              ? 'Tap the bookmark on any assessment to keep it here for later.'
              : '點選評估卡片上的書籤，就能在這裡找到已收藏的評估。'}
          </Label>
          <View style={{ marginTop: 12 }}>
            <PrimaryAction onPress={() => go('assessments')}>
              {en ? 'Browse assessments' : '瀏覽體能評估'}
            </PrimaryAction>
          </View>
        </View>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  section: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
  all: { flexDirection: 'row', alignItems: 'center', gap: 7, minHeight: 44 },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 4 },
  filter: {
    paddingHorizontal: 16,
    minHeight: 42,
    justifyContent: 'center',
    backgroundColor: '#F0F4FA',
    borderRadius: 22,
  },
  current: { backgroundColor: blue },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  card: {
    backgroundColor: 'white',
    overflow: 'hidden',
    boxShadow: '0 3px 14px rgba(16,42,84,0.065), 0 0 0 1px rgba(16,42,84,0.07)',
  },
  open: { flexGrow: 1, justifyContent: 'flex-start' },
  hovered: { backgroundColor: '#F6F9FF' },
  image: { width: '100%', aspectRatio: 740 / 398 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 13, padding: 9 },
  details: {
    paddingVertical: 19,
    paddingHorizontal: 21,
    gap: 10,
    flexDirection: 'row',
    alignItems: 'center',
    flexGrow: 1,
  },
  rowDetails: { flex: 1, paddingVertical: 8 },
  copy: { flexShrink: 1, flexGrow: 1, gap: 7 },
  info: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', columnGap: 10, rowGap: 3 },
  dot: { width: 3, height: 3, backgroundColor: '#9CA8B9', borderRadius: 2 },
  metric: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  sideSave: { position: 'absolute', right: 5, top: 8 },
  topSave: { position: 'absolute', right: 14, top: 14 },
  empty: { paddingVertical: 65, gap: 14, alignItems: 'center' },
});
