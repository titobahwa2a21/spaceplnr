import { useEffect, useState } from 'react';
import { ScrollView, Text } from 'react-native';

import { Screen, SectionCard, Title } from '@/components/UI';
import { supabase } from '@/lib/supabase';

type Favorite = { id: string; category: string; title: string };

export default function FavoritesScreen() {
  const [favorites, setFavorites] = useState<Favorite[]>([]);

  useEffect(() => {
    supabase
      .from('favorites')
      .select('id,category,title')
      .order('created_at', { ascending: false })
      .then(({ data }) => setFavorites((data as Favorite[]) ?? []));
  }, []);

  return (
    <Screen>
      <Title>Favorites</Title>
      <ScrollView>
        {favorites.map((fav) => (
          <SectionCard key={fav.id}>
            <Text style={{ fontWeight: '700' }}>{fav.title}</Text>
            <Text>{fav.category}</Text>
          </SectionCard>
        ))}
      </ScrollView>
    </Screen>
  );
}
