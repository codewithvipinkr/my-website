/**
 * VIPIN KUMAR — "Slow Cheetah" intro screen
 * React Native (Expo) version
 *
 * Setup:
 *   npx create-expo-app slow-cheetah
 *   cd slow-cheetah
 *   npx expo install react-native-svg expo-linear-gradient
 *   Replace the generated App.js with this file, then:
 *   npx expo start
 */

import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Animated,
  TouchableOpacity,
  Linking,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, {
  Path,
  Circle,
  Ellipse,
  Line,
  G,
} from 'react-native-svg';

const { width: SCREEN_W } = Dimensions.get('window');

const COLORS = {
  skyTop: '#4FB8E8',
  skyBottom: '#B6E6FF',
  grass: '#6FCB5E',
  grassDark: '#4FAE3F',
  sun: '#FFD23F',
  coral: '#FF6B4A',
  purple: '#8A5FE0',
  pink: '#FF7FB8',
  cream: '#FFF8EC',
  ink: '#22233A',
  white: '#FFFFFF',
};

const AnimatedG = Animated.createAnimatedComponent(G);

/* ----------------------------------------------------------------
   Reusable looping value helper
---------------------------------------------------------------- */
function useLoop(duration, delay = 0) {
  const val = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(val, {
          toValue: 1,
          duration,
          useNativeDriver: true,
        }),
        Animated.timing(val, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, []);
  return val;
}

function useFlap(duration = 300, delay = 0) {
  const val = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(val, { toValue: 1, duration, useNativeDriver: true }),
        Animated.timing(val, { toValue: 0, duration, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, []);
  return val;
}

/* ----------------------------------------------------------------
   Cloud
---------------------------------------------------------------- */
function Cloud({ top, size = 120, duration = 30000, delay = 0, opacity = 1 }) {
  const t = useLoop(duration, delay);
  const translateX = t.interpolate({
    inputRange: [0, 1],
    outputRange: [-160, SCREEN_W + 160],
  });
  return (
    <Animated.View
      style={[
        styles.cloudWrap,
        { top, width: size, height: size * 0.5, opacity, transform: [{ translateX }] },
      ]}
      pointerEvents="none"
    >
      <Svg viewBox="0 0 140 70" width="100%" height="100%">
        <G fill={COLORS.white} stroke={COLORS.ink} strokeWidth={3}>
          <Ellipse cx="45" cy="42" rx="35" ry="22" />
          <Ellipse cx="85" cy="35" rx="30" ry="26" />
          <Ellipse cx="105" cy="46" rx="24" ry="18" />
          <Ellipse cx="30" cy="50" rx="22" ry="16" />
        </G>
      </Svg>
    </Animated.View>
  );
}

/* ----------------------------------------------------------------
   Dragon — Dragon Tales style: rounded body, thick outline, simple eyes
---------------------------------------------------------------- */
function Dragon({ top, size = 150, duration = 17000, delay = 0, bodyColor, wingBack, wingFront, hornColor, riseHeight = 60 }) {
  const t = useLoop(duration, delay);
  const flap = useFlap(300, delay);

  const translateX = t.interpolate({
    inputRange: [0, 1],
    outputRange: [-180, SCREEN_W + 180],
  });
  const translateY = t.interpolate({
    inputRange: [0, 0.25, 0.5, 0.75, 1],
    outputRange: [riseHeight, riseHeight - 30, riseHeight + 20, riseHeight - 15, riseHeight],
  });
  const rotate = t.interpolate({
    inputRange: [0, 0.25, 0.5, 0.75, 1],
    outputRange: ['-3deg', '2deg', '-2deg', '3deg', '-3deg'],
  });
  const wingRotate = flap.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '-26deg'],
  });

  return (
    <Animated.View
      style={[
        styles.dragonWrap,
        {
          top,
          width: size,
          height: size * 0.75,
          transform: [{ translateX }, { translateY }, { rotate }],
        },
      ]}
      pointerEvents="none"
    >
      <Svg viewBox="0 0 160 120" width="100%" height="100%">
        {/* back wing */}
        <AnimatedG origin="50, 45" style={{ transform: [{ rotate: wingRotate }] }}>
          <Path
            d="M78 58 C 45 25, 10 30, 4 58 C 28 52, 52 58, 78 68 Z"
            fill={wingBack}
            stroke={COLORS.ink}
            strokeWidth={4}
          />
        </AnimatedG>

        {/* tail */}
        <Path
          d="M50 78 C 40 92, 34 100, 24 104"
          stroke={COLORS.ink}
          strokeWidth={7}
          fill="none"
          strokeLinecap="round"
        />

        {/* body */}
        <Ellipse cx="82" cy="62" rx="36" ry="24" fill={bodyColor} stroke={COLORS.ink} strokeWidth={4.5} />
        {/* head */}
        <Circle cx="122" cy="50" r="19" fill={bodyColor} stroke={COLORS.ink} strokeWidth={4.5} />
        {/* horns */}
        <Path d="M112 34 q3 -10 10 -12 q-2 8 1 13z" fill={hornColor} stroke={COLORS.ink} strokeWidth={3} />
        <Path d="M128 34 q-3 -10 -10 -12 q2 8 -1 13z" fill={hornColor} stroke={COLORS.ink} strokeWidth={3} />
        {/* eye */}
        <Circle cx="114" cy="48" r="7" fill={COLORS.white} stroke={COLORS.ink} strokeWidth={3} />
        <Circle cx="116" cy="49" r="3" fill={COLORS.ink} />
        {/* smile */}
        <Path d="M126 58 q6 2 10 -1" stroke={COLORS.ink} strokeWidth={3} fill="none" strokeLinecap="round" />

        {/* front wing */}
        <AnimatedG origin="90, 45" style={{ transform: [{ rotate: wingRotate }] }}>
          <Path
            d="M78 58 C 105 18, 148 18, 156 52 C 124 46, 100 54, 78 68 Z"
            fill={wingFront}
            stroke={COLORS.ink}
            strokeWidth={4}
          />
        </AnimatedG>
      </Svg>
    </Animated.View>
  );
}

/* ----------------------------------------------------------------
   Running cheetah — "Slow Cheetah"
---------------------------------------------------------------- */
function Cheetah() {
  const t = useLoop(6000);
  const bob = useFlap(140);

  const translateX = t.interpolate({
    inputRange: [0, 1],
    outputRange: [-140, SCREEN_W + 140],
  });
  const translateY = bob.interpolate({ inputRange: [0, 1], outputRange: [0, -7] });

  // four legs, phase-offset swing
  const leg1 = useLegSwing(0);
  const leg2 = useLegSwing(140);
  const leg3 = useLegSwing(70);
  const leg4 = useLegSwing(210);

  return (
    <Animated.View
      style={[
        styles.cheetahWrap,
        { transform: [{ translateX }, { translateY }] },
      ]}
      pointerEvents="none"
    >
      <Svg viewBox="0 0 110 70" width="100%" height="100%">
        <Path d="M8 30 Q -8 10, 10 5" stroke={COLORS.ink} strokeWidth={6} fill="none" strokeLinecap="round" />
        <Ellipse cx="55" cy="34" rx="38" ry="18" fill={COLORS.sun} stroke={COLORS.ink} strokeWidth={4} />
        <Circle cx="40" cy="28" r="3" fill={COLORS.ink} />
        <Circle cx="55" cy="24" r="3" fill={COLORS.ink} />
        <Circle cx="68" cy="30" r="3" fill={COLORS.ink} />
        <Circle cx="48" cy="40" r="3" fill={COLORS.ink} />
        <Circle cx="63" cy="42" r="3" fill={COLORS.ink} />
        <Circle cx="92" cy="24" r="15" fill={COLORS.sun} stroke={COLORS.ink} strokeWidth={4} />
        <Circle cx="87" cy="19" r="5" fill={COLORS.white} stroke={COLORS.ink} strokeWidth={2.5} />
        <Circle cx="88" cy="20" r="2" fill={COLORS.ink} />
        <Path d="M97 26 q5 2 7 -1" stroke={COLORS.ink} strokeWidth={3} fill="none" strokeLinecap="round" />
        <Path d="M85 12 l-4 -9 8 4z" fill={COLORS.coral} stroke={COLORS.ink} strokeWidth={3} />
        <Path d="M98 12 l4 -9 -8 4z" fill={COLORS.coral} stroke={COLORS.ink} strokeWidth={3} />

        <AnimatedG origin="35,46" style={{ transform: [{ rotate: leg1 }] }}>
          <Line x1="35" y1="46" x2="35" y2="64" stroke={COLORS.ink} strokeWidth={6} strokeLinecap="round" />
        </AnimatedG>
        <AnimatedG origin="50,48" style={{ transform: [{ rotate: leg2 }] }}>
          <Line x1="50" y1="48" x2="50" y2="66" stroke={COLORS.ink} strokeWidth={6} strokeLinecap="round" />
        </AnimatedG>
        <AnimatedG origin="65,48" style={{ transform: [{ rotate: leg3 }] }}>
          <Line x1="65" y1="48" x2="65" y2="66" stroke={COLORS.ink} strokeWidth={6} strokeLinecap="round" />
        </AnimatedG>
        <AnimatedG origin="80,46" style={{ transform: [{ rotate: leg4 }] }}>
          <Line x1="80" y1="46" x2="80" y2="64" stroke={COLORS.ink} strokeWidth={6} strokeLinecap="round" />
        </AnimatedG>
      </Svg>
    </Animated.View>
  );
}

function useLegSwing(delay) {
  const val = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(val, { toValue: 1, duration: 140, useNativeDriver: true }),
        Animated.timing(val, { toValue: 0, duration: 140, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, []);
  return val.interpolate({ inputRange: [0, 1], outputRange: ['32deg', '-32deg'] });
}

/* ----------------------------------------------------------------
   Rainbow (static illustration, gentle bob)
---------------------------------------------------------------- */
function Rainbow() {
  const bob = useFlap(3000);
  const translateY = bob.interpolate({ inputRange: [0, 1], outputRange: [0, -8] });
  return (
    <Animated.View style={[styles.rainbowWrap, { transform: [{ translateY }] }]} pointerEvents="none">
      <Svg viewBox="0 0 340 170" width="100%" height="100%">
        <Path d="M10 170 A160 160 0 0 1 330 170" fill="none" stroke={COLORS.coral} strokeWidth={13} />
        <Path d="M28 170 A142 142 0 0 1 312 170" fill="none" stroke={COLORS.sun} strokeWidth={13} />
        <Path d="M46 170 A124 124 0 0 1 294 170" fill="none" stroke={COLORS.grass} strokeWidth={13} />
        <Path d="M64 170 A106 106 0 0 1 276 170" fill="none" stroke="#4FB8E8" strokeWidth={13} />
        <Path d="M82 170 A88 88 0 0 1 258 170" fill="none" stroke={COLORS.purple} strokeWidth={13} />
      </Svg>
    </Animated.View>
  );
}

/* ----------------------------------------------------------------
   Sun (soft pulsing orb)
---------------------------------------------------------------- */
function Sun() {
  const pulse = useFlap(2000);
  const scale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.05] });
  return (
    <Animated.View style={[styles.sunOrb, { transform: [{ scale }] }]} pointerEvents="none" />
  );
}

/* ----------------------------------------------------------------
   Main screen
---------------------------------------------------------------- */
export default function App() {
  const openLink = (url) => Linking.openURL(url);

  return (
    <ScrollView style={styles.page} contentContainerStyle={{ paddingBottom: 40 }}>

      {/* HERO */}
      <LinearGradient
        colors={[COLORS.skyTop, COLORS.skyBottom]}
        style={styles.hero}
      >
        <Sun />
        <Rainbow />
        <Cloud top={40} size={130} duration={34000} />
        <Cloud top={160} size={95} duration={26000} delay={2000} opacity={0.95} />
        <Cloud top={260} size={160} duration={42000} delay={6000} opacity={0.85} />

        <Dragon
          top={90}
          size={150}
          duration={17000}
          bodyColor={COLORS.purple}
          wingBack="#7A4FCB"
          wingFront="#B08CF0"
          hornColor={COLORS.sun}
          riseHeight={40}
        />
        <Dragon
          top={170}
          size={120}
          duration={23000}
          delay={3000}
          bodyColor="#5EC8E8"
          wingBack="#3FA8D8"
          wingFront="#7FDBF5"
          hornColor={COLORS.coral}
          riseHeight={70}
        />

        <View style={styles.heroContent}>
          <View style={styles.eyebrow}>
            <Text style={styles.eyebrowText}>👋 Talent Acquisition Professional</Text>
          </View>
          <Text style={styles.h1}>
            VIPIN <Text style={{ color: COLORS.coral }}>KUMAR</Text>
          </Text>
          <View style={styles.nicknameBadge}>
            <Text style={styles.nicknameText}>🐆 aka "Slow Cheetah"</Text>
          </View>
          <View style={styles.taglineWrap}>
            <Text style={styles.tagline}>
              Designing high-performance teams that think smart and scale fast.
            </Text>
          </View>

          <View style={styles.ctaRow}>
            <TouchableOpacity style={[styles.btn, styles.btnPrimary]} onPress={() => {}}>
              <Text style={styles.btnPrimaryText}>Let's Connect →</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.btn, styles.btnSecondary]}
              onPress={() => openLink('https://www.instagram.com/lordvoldemort_13/')}
            >
              <Text style={styles.btnSecondaryText}>📸 Instagram</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.btn, styles.btnSecondary]}
              onPress={() => openLink('https://www.youtube.com/@lifeofbiker2143')}
            >
              <Text style={styles.btnSecondaryText}>🎥 YouTube</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ground with running cheetah */}
        <View style={styles.ground}>
          <Cheetah />
        </View>
      </LinearGradient>

      {/* ABOUT */}
      <View style={styles.section}>
        <View style={styles.sectionHead}>
          <Text style={styles.kicker}>GET TO KNOW ME</Text>
          <Text style={styles.h2}>About Me</Text>
        </View>
        <View style={styles.aboutGrid}>
          <AboutCard emoji="🏍️" bg="#FFE7A6" title="Motorhead" text="Life on two wheels — chasing highways, engines, and the next long ride." />
          <AboutCard emoji="🏸" bg="#C9F2CC" title="Outdoor Games" text="If it's played outside and keeps score, I'm probably already on the field." />
          <AboutCard emoji="✨" bg="#E1D2FF" title="Trying New Things" text="Always up for something I haven't done before — that's where the good stories start." />
        </View>
      </View>

      {/* SKILLS */}
      <View style={[styles.section, { backgroundColor: COLORS.cream }]}>
        <View style={styles.sectionHead}>
          <Text style={styles.kicker}>WHAT I DO</Text>
          <Text style={styles.h2}>Skills & Expertise</Text>
        </View>
        <View style={styles.skillsWrap}>
          <SkillPill emoji="🎯" label="Talent Acquisition" bg={COLORS.sun} />
          <SkillPill emoji="🕵️" label="Headhunting" bg="#B9F2C0" />
          <SkillPill emoji="🌐" label="Sourcing & Networking" bg="#BEE3F8" />
          <SkillPill emoji="🧠" label="Talent Strategy" bg="#EAD6FF" />
        </View>
      </View>

      {/* QUOTE */}
      <View style={styles.quoteSection}>
        <Svg viewBox="0 0 160 120" width={76} height={57} style={{ marginBottom: 16 }}>
          <Ellipse cx="82" cy="62" rx="36" ry="24" fill={COLORS.sun} stroke={COLORS.ink} strokeWidth={4.5} />
          <Circle cx="122" cy="50" r="19" fill={COLORS.sun} stroke={COLORS.ink} strokeWidth={4.5} />
          <Path d="M112 34 q3 -10 10 -12 q-2 8 1 13z" fill={COLORS.coral} stroke={COLORS.ink} strokeWidth={3} />
          <Path d="M128 34 q-3 -10 -10 -12 q2 8 -1 13z" fill={COLORS.coral} stroke={COLORS.ink} strokeWidth={3} />
          <Circle cx="114" cy="48" r="7" fill={COLORS.white} stroke={COLORS.ink} strokeWidth={3} />
          <Circle cx="116" cy="49" r="3" fill={COLORS.ink} />
          <Path d="M126 58 q6 2 10 -1" stroke={COLORS.ink} strokeWidth={3} fill="none" strokeLinecap="round" />
        </Svg>
        <Text style={styles.kickerLight}>WORDS I LIVE BY</Text>
        <Text style={styles.h2Light}>My Motto</Text>
        <View style={styles.bubble}>
          <Text style={styles.urduText}>
            "Ek umar bhi kam hai mohabbat ke liye,{'\n'}
            Log waqt kahaañ se nikaal lete hain nafrat ke liye."
          </Text>
        </View>
        <Text style={styles.quoteSource}>— Vipin Kumar</Text>
      </View>

      {/* CONTACT */}
      <View style={[styles.section, { backgroundColor: COLORS.skyBottom, alignItems: 'center' }]}>
        <View style={styles.sectionHead}>
          <Text style={styles.kicker}>SAY HELLO</Text>
          <Text style={styles.h2}>Let's Connect</Text>
        </View>
        <View style={styles.ctaRow}>
          <TouchableOpacity
            style={[styles.btn, styles.btnPrimary]}
            onPress={() => openLink('mailto:vipinkr2143@gmail.com')}
          >
            <Text style={styles.btnPrimaryText}>✉️ Email Me</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.btn, styles.btnSecondary]}
            onPress={() => openLink('https://www.instagram.com/lordvoldemort_13/')}
          >
            <Text style={styles.btnSecondaryText}>📸 DM on Instagram</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.btn, styles.btnSecondary]}
            onPress={() => openLink('https://www.youtube.com/@lifeofbiker2143')}
          >
            <Text style={styles.btnSecondaryText}>🎥 Watch on YouTube</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.catchphrase}>
          <Text style={styles.catchphraseText}>🐆 "Slow name, fast game."</Text>
        </View>
      </View>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Built with 💛 for Vipin Kumar — the Slow Cheetah.
        </Text>
      </View>
    </ScrollView>
  );
}

function AboutCard({ emoji, bg, title, text }) {
  return (
    <View style={styles.aboutCard}>
      <View style={[styles.iconBadge, { backgroundColor: bg }]}>
        <Text style={{ fontSize: 30 }}>{emoji}</Text>
      </View>
      <Text style={styles.aboutTitle}>{title}</Text>
      <Text style={styles.aboutText}>{text}</Text>
    </View>
  );
}

function SkillPill({ emoji, label, bg }) {
  return (
    <View style={[styles.skillPill, { backgroundColor: bg }]}>
      <Text style={styles.skillPillText}>{emoji} {label}</Text>
    </View>
  );
}

/* ----------------------------------------------------------------
   Styles
---------------------------------------------------------------- */
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: COLORS.cream },

  hero: {
    minHeight: 720,
    paddingTop: 60,
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  sunOrb: {
    position: 'absolute',
    top: 40,
    left: 24,
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: COLORS.sun,
  },
  rainbowWrap: { position: 'absolute', top: 20, right: -60, width: 260, height: 130 },
  cloudWrap: { position: 'absolute' },
  dragonWrap: { position: 'absolute', left: 0 },
  cheetahWrap: { position: 'absolute', bottom: 10, width: 110, height: 70 },

  heroContent: { alignItems: 'center', paddingHorizontal: 24, marginTop: 90, zIndex: 10 },
  eyebrow: {
    backgroundColor: COLORS.white,
    borderWidth: 3,
    borderColor: COLORS.ink,
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 18,
    marginBottom: 18,
  },
  eyebrowText: { fontWeight: '700', fontSize: 13, color: COLORS.ink },
  h1: {
    fontSize: 46,
    fontWeight: '800',
    color: COLORS.white,
    textAlign: 'center',
    textShadowColor: 'rgba(34,35,58,0.35)',
    textShadowOffset: { width: 3, height: 4 },
    textShadowRadius: 0,
  },
  nicknameBadge: {
    backgroundColor: COLORS.sun,
    borderWidth: 3,
    borderColor: COLORS.ink,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 22,
    marginTop: 16,
  },
  nicknameText: { fontWeight: '800', fontSize: 17, color: COLORS.ink },
  taglineWrap: {
    marginTop: 18,
    backgroundColor: 'rgba(255,255,255,0.55)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 14,
    maxWidth: 320,
  },
  tagline: { fontWeight: '700', fontSize: 15, textAlign: 'center', color: COLORS.ink },

  ctaRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12, marginTop: 26 },
  btn: {
    borderWidth: 3,
    borderColor: COLORS.ink,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginHorizontal: 4,
    marginVertical: 4,
  },
  btnPrimary: { backgroundColor: COLORS.coral },
  btnPrimaryText: { fontWeight: '700', color: COLORS.white, fontSize: 14 },
  btnSecondary: { backgroundColor: COLORS.white },
  btnSecondaryText: { fontWeight: '700', color: COLORS.ink, fontSize: 14 },

  ground: {
    width: '100%',
    height: 110,
    backgroundColor: COLORS.grass,
    borderTopWidth: 5,
    borderTopColor: COLORS.ink,
    marginTop: 40,
    overflow: 'hidden',
  },

  section: { paddingVertical: 60, paddingHorizontal: 24, backgroundColor: COLORS.white },
  sectionHead: { alignItems: 'center', marginBottom: 30 },
  kicker: { fontWeight: '800', color: COLORS.purple, letterSpacing: 1, fontSize: 12 },
  h2: { fontFamily: undefined, fontSize: 28, fontWeight: '800', color: COLORS.ink, marginTop: 4 },
  kickerLight: { fontWeight: '800', color: COLORS.sun, letterSpacing: 1, fontSize: 12 },
  h2Light: { fontSize: 28, fontWeight: '800', color: COLORS.white, marginTop: 4, marginBottom: 20 },

  aboutGrid: { gap: 18 },
  aboutCard: {
    backgroundColor: COLORS.cream,
    borderWidth: 3,
    borderColor: COLORS.ink,
    borderRadius: 22,
    padding: 24,
    alignItems: 'center',
    marginBottom: 18,
  },
  iconBadge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 3,
    borderColor: COLORS.ink,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  aboutTitle: { fontSize: 18, fontWeight: '800', color: COLORS.ink, marginBottom: 6 },
  aboutText: { fontSize: 14, color: COLORS.ink, opacity: 0.75, textAlign: 'center', lineHeight: 20 },

  skillsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 14, justifyContent: 'center' },
  skillPill: {
    borderWidth: 3,
    borderColor: COLORS.ink,
    borderRadius: 999,
    paddingVertical: 14,
    paddingHorizontal: 22,
    margin: 6,
  },
  skillPillText: { fontWeight: '700', fontSize: 15, color: COLORS.ink },

  quoteSection: { backgroundColor: COLORS.purple, paddingVertical: 70, paddingHorizontal: 24, alignItems: 'center' },
  bubble: {
    backgroundColor: COLORS.white,
    borderWidth: 4,
    borderColor: COLORS.ink,
    borderRadius: 24,
    padding: 26,
    maxWidth: 420,
  },
  urduText: { fontSize: 18, fontWeight: '600', color: COLORS.ink, textAlign: 'center', lineHeight: 28 },
  quoteSource: { marginTop: 22, fontWeight: '700', color: COLORS.white, opacity: 0.9 },

  catchphrase: {
    marginTop: 40,
    backgroundColor: COLORS.white,
    borderWidth: 3,
    borderColor: COLORS.ink,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 22,
  },
  catchphraseText: { fontWeight: '800', fontSize: 16, color: COLORS.ink },

  footer: { backgroundColor: COLORS.ink, paddingVertical: 26, alignItems: 'center' },
  footerText: { color: COLORS.cream, fontWeight: '600', fontSize: 13 },
});
