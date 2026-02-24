import { useEffect, useState } from 'react';
import { Alert, ScrollView, Text } from 'react-native';

import { Field, Label, PrimaryButton, Screen, Title } from '@/components/UI';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';

export default function ProfileScreen() {
  const { signOut } = useAuth();
  const [profileId, setProfileId] = useState<string | null>(null);
  const [displayName, setDisplayName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    supabase
      .from('profiles')
      .select('id,display_name,description')
      .single()
      .then(({ data }) => {
        if (data) {
          setProfileId(data.id);
          setDisplayName(data.display_name ?? '');
          setDescription(data.description ?? '');
        }
      });
  }, []);

  return (
    <Screen>
      <Title>Profile</Title>
      <ScrollView>
        <Label>Display name</Label>
        <Field value={displayName} onChangeText={setDisplayName} />
        <Label>Description</Label>
        <Field value={description} onChangeText={setDescription} multiline style={{ minHeight: 100 }} />
        <PrimaryButton
          title="Save changes"
          onPress={async () => {
            if (!profileId) return;
            const { error } = await supabase.from('profiles').update({ display_name: displayName, description }).eq('id', profileId);
            if (error) Alert.alert('Update failed', error.message);
          }}
        />
        <PrimaryButton title="Sign out" onPress={() => signOut()} />
        <Text>Manage co-managers, verification docs, and settings from this screen.</Text>
      </ScrollView>
    </Screen>
  );
}
