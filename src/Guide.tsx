import { useState } from 'react';
import { Linking, Pressable, StyleSheet, View } from 'react-native';
import { ArrowLeft, ClipboardCheck, ExternalLink, ShieldCheck } from './icons';
import { type Assessment } from './assessments';
import { Metadata, Picture } from './Catalogue';
import { tabs } from './NavigationBar';
import { blue, Label, line, muted, SaveButton, useApp, useLayout, type Interaction } from './ui';

function SquareDiagram() {
  const { language } = useApp();
  return (
    <View
      style={s.diagram}
      accessible
      accessibilityLabel={
        language === 'en'
          ? 'Start at 1, bottom left, facing 2. Square 3 is top right, 4 is bottom right.'
          : '從左下格 1 出發，面向 2。右上為 3，右下為 4。'
      }
    >
      {[2, 3, 1, 4].map((n) => (
        <View key={n} style={[s.square, n === 1 && { backgroundColor: blue }]}>
          <Label weight={800} color={n === 1 ? 'white' : blue}>
            {n === 1 ? '1 ↑' : n}
          </Label>
        </View>
      ))}
    </View>
  );
}

export function Guide({ item }: { item: Assessment }) {
  const { tab, back, language } = useApp();
  const { compact, content } = useLayout();
  const [failed, setFailed] = useState(false);
  const en = language === 'en';
  const stacked = compact || content < 820;
  const source =
    item.id === 'stages'
      ? 'CDC STEADI'
      : item.id === 'dual-square'
        ? en
          ? 'University of North Dakota'
          : '北達科他大學'
        : 'Shirley Ryan AbilityLab';

  return (
    <View style={{ paddingTop: compact ? 4 : 18, gap: 16 }}>
      <View style={s.bar}>
        <Pressable
          accessibilityRole="button"
          onPress={back}
          style={({ pressed, hovered }: Interaction) => [s.back, (pressed || hovered) && s.dim]}
        >
          <ArrowLeft size={20} color={blue} />
          <Label color={blue} weight={700}>
            {tabs[tab][language]}
          </Label>
        </Pressable>
        <SaveButton item={item} />
      </View>
      <View style={[s.columns, stacked && { flexDirection: 'column', gap: 26 }]}>
        <View style={{ width: stacked ? '100%' : '35%', gap: 18 }}>
          <View style={s.art}>
            <Picture item={item} />
          </View>
          <Label
            accessibilityRole="header"
            size={compact ? 27 : 33}
            weight={800}
            style={{ letterSpacing: en ? -0.8 : 0 }}
          >
            {item.title[language]}
          </Label>
          <Metadata item={item} />
          <View style={{ gap: 6 }}>
            <Label weight={800} size={18}>
              {en ? 'What you’ll need' : '準備物品'}
            </Label>
            <Label color={muted} style={s.text}>
              {item.equipment[language]}
            </Label>
          </View>
          <View style={s.safety}>
            <ShieldCheck size={21} color="#226755" />
            <Label size={15} color="#184C41" style={{ flex: 1, lineHeight: 23 }}>
              {item.safety[language]}
            </Label>
          </View>
        </View>
        <View style={stacked ? {} : { flex: 1 }}>
          <Label accessibilityRole="header" weight={800} size={compact ? 23 : 28}>
            {en ? 'How to do it' : '測試步驟'}
          </Label>
          {item.steps.map((step, index) => (
            <View key={step.en} style={s.step}>
              <View style={s.number}>
                <Label size={15} weight={800} color={blue}>
                  {index + 1}
                </Label>
              </View>
              <View style={{ flex: 1 }}>
                <Label style={s.text} size={compact ? 16 : 17}>
                  {step[language]}
                </Label>
                {item.id.includes('square') && index === 0 && <SquareDiagram />}
              </View>
            </View>
          ))}
          <View style={s.result}>
            <ClipboardCheck color={blue} size={22} />
            <View style={{ flex: 1, gap: 6 }}>
              <Label weight={800} size={17}>
                {en ? 'What to record' : '記錄結果'}
              </Label>
              <Label style={s.text}>{item.result[language]}</Label>
            </View>
          </View>
          <Pressable
            accessibilityRole="link"
            onPress={() =>
              Linking.openURL(item.source)
                .then(() => setFailed(false))
                .catch(() => setFailed(true))
            }
            style={({ hovered, pressed }: Interaction) => [s.source, (pressed || hovered) && s.dim]}
          >
            <Label color={muted} weight={600} size={14} style={{ flexShrink: 1 }}>
              {en ? 'Source' : '英文來源'} · {source}
            </Label>
            <ExternalLink color={muted} size={15} />
          </Pressable>
          {failed && (
            <Label selectable color={muted}>
              {en ? 'Copy this link to your browser' : '請複製連結，貼到瀏覽器開啟'} — {item.source}
            </Label>
          )}
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  bar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  back: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 44 },
  dim: { opacity: 0.65 },
  columns: { flexDirection: 'row', gap: 54 },
  art: { overflow: 'hidden', borderRadius: 20 },
  text: { lineHeight: 26 },
  safety: { flexDirection: 'row', gap: 10, padding: 16, backgroundColor: '#ECF9F4', borderRadius: 14 },
  step: { flexDirection: 'row', gap: 14, paddingVertical: 17, borderBottomWidth: 1, borderColor: line },
  number: {
    alignSelf: 'flex-start',
    width: 30,
    minHeight: 30,
    backgroundColor: '#EBF1FF',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  diagram: { marginTop: 12, gap: 3, width: 123, flexDirection: 'row', flexWrap: 'wrap' },
  square: {
    width: 60,
    height: 50,
    backgroundColor: '#EBF1FF',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  result: {
    flexDirection: 'row',
    padding: 18,
    gap: 10,
    backgroundColor: '#F2F6FF',
    borderRadius: 16,
    marginTop: 24,
  },
  source: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 48,
    marginTop: 8,
    alignSelf: 'flex-start',
  },
});
