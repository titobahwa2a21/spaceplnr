import { router } from 'expo-router';
import { Text, View } from 'react-native';

import { PrimaryButton, Screen, Title } from '@/components/UI';
import { useAuth } from '@/context/AuthContext';

export default function RoleSelectionScreen() {
  const { setRole } = useAuth();

  return (
    <Screen>
      <Title>Choose your role</Title>
      <Text>Select who you are in SpacePlnr.</Text>
      <View style={{ gap: 8 }}>
        <PrimaryButton
          title="I am a Space Owner"
          onPress={() => {
            setRole('space_owner');
            router.push('/(auth)/signup');
          }}
        />
        <PrimaryButton
          title="I am a Supplier"
          onPress={() => {
            setRole('supplier');
            router.push('/(auth)/signup');
          }}
        />
      </View>
      <PrimaryButton title="Already have an account" onPress={() => router.push('/(auth)/signin')} />
    </Screen>
  );
}
