import { Redirect } from 'expo-router';

import { useAuth } from '@/context/AuthContext';

export default function IndexPage() {
  const { session } = useAuth();
  return <Redirect href={session ? '/(tabs)/home' : '/(auth)/role'} />;
}
