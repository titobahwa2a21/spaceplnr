import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, Text } from 'react-native';

import { Field, Label, PrimaryButton, Screen, Title } from '@/components/UI';
import { supabase } from '@/lib/supabase';

export default function SupplierOnboarding() {
  const [businessName, setBusinessName] = useState('Studio Name');
  const [specialization, setSpecialization] = useState('Interior Design, Renovation');
  const [coverage, setCoverage] = useState('Dubai + Abu Dhabi');
  const [styles, setStyles] = useState('Modern, Minimalist, Scandinavian');
  const [budgetRange, setBudgetRange] = useState('Projects from 10k USD');
  const [description, setDescription] = useState('We design functional and premium spaces for residential clients.');

  return (
    <Screen>
      <ScrollView>
        <Title>Supplier profile</Title>
        <Text>Complete this to start appearing in owner recommendations.</Text>
        <Label>Business Name</Label>
        <Field value={businessName} onChangeText={setBusinessName} />
        <Label>Specialization</Label>
        <Field value={specialization} onChangeText={setSpecialization} />
        <Label>Service Coverage</Label>
        <Field value={coverage} onChangeText={setCoverage} />
        <Label>Style Expertise</Label>
        <Field value={styles} onChangeText={setStyles} />
        <Label>Budget Range</Label>
        <Field value={budgetRange} onChangeText={setBudgetRange} />
        <Label>Describe Your Work</Label>
        <Field value={description} onChangeText={setDescription} multiline style={{ minHeight: 100 }} />
        <PrimaryButton
          title="Submit for verification"
          onPress={async () => {
            const { data: authData } = await supabase.auth.getUser();
            if (!authData.user) return;

            const { error } = await supabase.from('profiles').upsert({
              user_id: authData.user.id,
              role: 'supplier',
              display_name: businessName,
              space_type: coverage,
              styles: styles.split(',').map((v) => v.trim()),
              services_needed: specialization.split(',').map((v) => v.trim()),
              budget_range: budgetRange,
              description,
              verification_status: 'pending'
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
