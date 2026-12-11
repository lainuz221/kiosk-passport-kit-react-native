import React from 'react';
import { Button, SafeAreaView, Text, View } from 'react-native';
import { useVerification } from './src/useVerification';

// Passport Kiosk Self-Service Check (React Native, style B). All engine state lives in one hook.
const PROBE_URI = 'file:///path/to/probe.jpg';
const REFERENCE_URI = 'file:///path/to/reference.jpg';

export default function App() {
  const { phase, message, check } = useVerification(REFERENCE_URI);

  return (
    <SafeAreaView style={{ flex: 1, padding: 24, justifyContent: 'center' }}>
      <View style={{ gap: 12 }}>
        <Text style={{ fontSize: 18, fontWeight: '700' }}>Passport Kiosk Self-Service Check</Text>
        <Text>{message}</Text>
        <Button title="Start check" disabled={phase === 'busy'} onPress={() => check(PROBE_URI)} />
      </View>
    </SafeAreaView>
  );
}
