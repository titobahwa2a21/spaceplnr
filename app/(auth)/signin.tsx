import { router } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';

import { Field, Label, PrimaryButton, Screen, Title } from '@/components/UI';
import { useAuth } from '@/context/AuthContext';

export default function SignInScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <Screen>
      <Title>Welcome back</Title>
      <Label>Email</Label>
      <Field value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <Label>Password</Label>
      <Field value={password} onChangeText={setPassword} secureTextEntry />
      <PrimaryButton
        title="Sign in"
        onPress={async () => {
          try {
            await signIn(email, password);
            router.replace('/(tabs)/home');
          } catch (error) {
            Alert.alert('Sign in failed', (error as Error).message);
          }
        }}
      />
    </Screen>
  );
}
