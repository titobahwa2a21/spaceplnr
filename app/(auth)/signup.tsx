import { Link, router } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';

import { Field, Label, PrimaryButton, Screen, Title } from '@/components/UI';
import { useAuth } from '@/context/AuthContext';

export default function SignUpScreen() {
  const { signUp, signInWithApple, role } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <Screen>
      <Title>Create account</Title>
      <Label>Email</Label>
      <Field value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <Label>Password</Label>
      <Field value={password} onChangeText={setPassword} secureTextEntry />
      <PrimaryButton
        title="Sign up"
        onPress={async () => {
          try {
            await signUp(email, password);
            router.replace(role === 'supplier' ? '/(onboarding)/supplier' : '/(onboarding)/space-owner');
          } catch (error) {
            Alert.alert('Sign up failed', (error as Error).message);
          }
        }}
      />
      <PrimaryButton
        title="Continue with Apple"
        onPress={async () => {
          try {
            await signInWithApple();
            router.replace(role === 'supplier' ? '/(onboarding)/supplier' : '/(onboarding)/space-owner');
          } catch (error) {
            Alert.alert('Apple sign-in failed', (error as Error).message);
          }
        }}
      />
      <Link href="/(auth)/signin">Already have an account? Sign in</Link>
    </Screen>
  );
}
