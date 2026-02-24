import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, Text } from 'react-native';

import { Field, Label, PrimaryButton, Screen, Title } from '@/components/UI';
import { supabase } from '@/lib/supabase';

export default function SpaceOwnerOnboarding() {
  const [spaceName, setSpaceName] = useState('My Apartment');
  const [spaceType, setSpaceType] = useState('Apartment');
  const [styleTags, setStyleTags] = useState('Modern, Japandi');
  const [services, setServices] = useState('Interior Design, Furniture Sourcing');
  const [budget, setBudget] = useState('20k-50k USD');
  const [description, setDescription] = useState('Warm neutral tones with natural textures and open space.');

  return (
    <Screen>
      <ScrollView>
        <Title>Space details</Title>
        <Text>Set your profile to generate AI space mood boards and supplier matches.</Text>
        <Label>Space Name</Label>
        <Field value={spaceName} onChangeText={setSpaceName} />
        <Label>Space Type</Label>
        <Field value={spaceType} onChangeText={setSpaceType} />
        <Label>Styles</Label>
        <Field value={styleTags} onChangeText={setStyleTags} />
        <Label>Desired Services</Label>
        <Field value={services} onChangeText={setServices} />
        <Label>Budget</Label>
        <Field value={budget} onChangeText={setBudget} />
        <Label>Describe Your Desired Look</Label>
        <Field value={description} onChangeText={setDescription} multiline style={{ minHeight: 100 }} />
        <PrimaryButton
          title="Complete setup"
          onPress={async () => {
            const { data: authData } = await supabase.auth.getUser();
            if (!authData.user) return;

            const { error } = await supabase.from('profiles').upsert({
              user_id: authData.user.id,
              role: 'space_owner',
              display_name: spaceName,
              space_type: spaceType,
              styles: styleTags.split(',').map((v) => v.trim()),
              services_needed: services.split(',').map((v) => v.trim()),
              budget_range: budget,
              description
            });

            if (error) {
              Alert.alert('Setup failed', error.message);
              return;
            }

            router.replace('/(tabs)/home');
          }}
        />
      </ScrollView>
    </Screen>
  );
}
