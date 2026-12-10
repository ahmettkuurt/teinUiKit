// Example screen. Copy it into a new project to see the kit working.
import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { GradientView, Icon, ThemeProvider, iconNames, useTheme, type BrandName, type ColorMode } from '@ahmettkuurt/ui-kit';

const BRANDS: BrandName[] = ['cyan', 'indigo', 'emerald', 'rose', 'gold'];

function Screen(props: { brand: BrandName; mode: ColorMode; onBrand: (b: BrandName) => void; onMode: () => void }) {
  const { colors, radius, space, typography, shadows } = useTheme();
  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg.page }} contentContainerStyle={{ padding: space[16], gap: space[16] }}>
      <GradientView name="brand" style={{ borderRadius: radius.card, padding: space[20], gap: space[4] }}>
        <Icon name="sparkles" color="#ffffff" />
        <Text style={[typography.title1, { color: '#ffffff' }]}>UI Kit</Text>
        <Text style={[typography.code, { color: '#ffffff' }]}>colors, icons, gradients, fonts</Text>
      </GradientView>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space[8] }}>
        {BRANDS.map((b) => (
          <Pressable
            key={b}
            onPress={() => props.onBrand(b)}
            style={{
              paddingHorizontal: space[12],
              height: 32,
              justifyContent: 'center',
              borderRadius: radius.full,
              borderWidth: 1,
              borderColor: b === props.brand ? colors.border.brand : colors.border.default,
              backgroundColor: b === props.brand ? colors.bg.brandSoft : colors.bg.surface,
            }}
          >
            <Text style={[typography.footnoteSemibold, { color: b === props.brand ? colors.text.brand : colors.text.secondary }]}>{b}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        onPress={props.onMode}
        style={[
          {
            height: 48,
            borderRadius: radius.control,
            backgroundColor: colors.bg.brand,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: space[8],
          },
          shadows.brand,
        ]}
      >
        <Icon name={props.mode === 'dark' ? 'sun' : 'moon'} size="md" color={colors.text.onBrand} />
        <Text style={[typography.bodySemibold, { color: colors.text.onBrand }]}>{props.mode === 'dark' ? 'Light' : 'Dark'}</Text>
      </Pressable>

      <View
        style={{
          backgroundColor: colors.bg.surface,
          borderColor: colors.border.default,
          borderWidth: 1,
          borderRadius: radius.card,
          padding: space[16],
          flexDirection: 'row',
          flexWrap: 'wrap',
          gap: space[16],
        }}
      >
        {iconNames.map((name) => (
          <Icon key={name} name={name} accessibilityLabel={name} />
        ))}
      </View>
    </ScrollView>
  );
}

export default function App() {
  const [brand, setBrand] = useState<BrandName>('cyan');
  const [mode, setMode] = useState<ColorMode>('dark');
  return (
    <ThemeProvider brand={brand} mode={mode}>
      <Screen brand={brand} mode={mode} onBrand={setBrand} onMode={() => setMode(mode === 'dark' ? 'light' : 'dark')} />
    </ThemeProvider>
  );
}
