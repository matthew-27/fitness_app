import { Image, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { blue, Label, PrimaryAction, useApp, useLayout } from './ui';

export function Hero() {
  const { language, go } = useApp();
  const { content, fontScale, short } = useLayout();
  const en = language === 'en';
  const stacked = content < 620 || content / fontScale < 510;
  const size = stacked ? Math.min(content * 0.112, 46) : Math.min(short ? 56 : 66, content * 0.061);
  const padding = stacked ? Math.min(32, content * 0.07) : content * 0.052;
  const artHeight = stacked ? Math.min(255, content * 0.54) : 0;

  return (
    <View
      style={[
        s.hero,
        stacked && { backgroundColor: '#C6EBFF' },
        { borderRadius: stacked ? 23 : 30, minHeight: stacked ? 0 : content * (short ? 0.3 : 0.36) },
      ]}
    >
      <View
        style={
          stacked
            ? [s.mobileArt, { height: artHeight, width: artHeight * 2.5 }]
            : [StyleSheet.absoluteFill, short && { left: content * 0.14 }]
        }
      >
        <Image
          accessible={false}
          resizeMode="stretch"
          source={require('../assets/trail.jpg')}
          style={s.art}
        />
        {stacked ? (
          <LinearGradient colors={['#C6EBFF', 'rgba(198,235,255,0)']} style={s.fade} />
        ) : (
          <LinearGradient
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            colors={['#DDF3FF', 'rgba(220,243,255,0.62)', 'rgba(220,243,255,0)']}
            locations={[0, 0.26, 0.5]}
            style={StyleSheet.absoluteFill}
          />
        )}
      </View>
      <View
        style={{
          marginLeft: padding,
          marginRight: stacked ? padding : content * 0.55,
          paddingTop: stacked ? padding : padding * (short ? 0.52 : 0.72),
          paddingBottom: stacked ? artHeight + 6 : padding * (short ? 0.52 : 0.72),
        }}
      >
        <Label
          accessibilityRole="header"
          weight={800}
          size={size}
          style={{ letterSpacing: en ? -size * 0.045 : 0, lineHeight: size * 1.09 }}
        >
          {en ? 'Move with\nconfidence' : '認識身體\n自信運動'}
          <Label weight={800} size={size} color={blue}>
            {en ? '.' : '。'}
          </Label>
        </Label>
        <Label
          color="#324864"
          size={stacked ? 15 : content < 960 ? 16 : 18}
          style={{
            lineHeight: stacked ? 22 : 27,
            maxWidth: 388,
            marginTop: stacked || short ? 12 : 18,
            marginBottom: stacked || short ? 19 : 28,
          }}
        >
          {en
            ? 'Check your strength, balance, and mobility with nine guided tests.'
            : '透過九項測試，一步步了解你的肌力、平衡感、行動能力與耐力。'}
        </Label>
        <PrimaryAction onPress={() => go('assessments')}>
          {en ? 'Physical assessments' : '體能評估'}
        </PrimaryAction>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  hero: { backgroundColor: '#DDF3FF', overflow: 'hidden', justifyContent: 'center' },
  art: { width: '100%', height: '100%' },
  mobileArt: { position: 'absolute', right: 0, bottom: 0 },
  fade: { position: 'absolute', width: '100%', top: 0, height: '6%' },
});
