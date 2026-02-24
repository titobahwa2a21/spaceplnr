import { useEffect, useState } from 'react';
import { ScrollView, Text } from 'react-native';

import { Screen, SectionCard, Title } from '@/components/UI';
import { supabase } from '@/lib/supabase';

type Milestone = { id: string; name: string; due_date: string; status: string };

export default function ProjectsScreen() {
  const [milestones, setMilestones] = useState<Milestone[]>([]);

  useEffect(() => {
    supabase
      .from('milestones')
      .select('id,name,due_date,status')
      .order('due_date', { ascending: true })
      .then(({ data }) => setMilestones((data as Milestone[]) ?? []));
  }, []);

  return (
    <Screen>
      <Title>Project hub</Title>
      <ScrollView>
        {milestones.map((item) => (
          <SectionCard key={item.id}>
            <Text style={{ fontWeight: '700' }}>{item.name}</Text>
            <Text>{item.status}</Text>
            <Text>Due: {new Date(item.due_date).toLocaleDateString()}</Text>
          </SectionCard>
        ))}
      </ScrollView>
    </Screen>
  );
}
