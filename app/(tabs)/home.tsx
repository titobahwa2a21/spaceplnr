import { useEffect, useState } from 'react';
import { ScrollView, Text } from 'react-native';

import { Screen, SectionCard, Title } from '@/components/UI';
import { supabase } from '@/lib/supabase';

type Recommendation = { id: string; title: string; subtitle: string };

export default function HomeScreen() {
  const [suggestions, setSuggestions] = useState<Recommendation[]>([]);

  useEffect(() => {
    supabase
      .from('recommendations')
      .select('id,title,subtitle')
      .order('created_at', { ascending: false })
      .limit(6)
      .then(({ data }) => setSuggestions((data as Recommendation[]) ?? []));
  }, []);

  return (
    <Screen>
      <Title>Hello</Title>
      <ScrollView>
        <Text>Suggested suppliers and spaces generated from your profile.</Text>
        {suggestions.map((item) => (
          <SectionCard key={item.id}>
            <Text style={{ fontWeight: '700', fontSize: 16 }}>{item.title}</Text>
            <Text>{item.subtitle}</Text>
          </SectionCard>
        ))}
      </ScrollView>
    </Screen>
  );
}
