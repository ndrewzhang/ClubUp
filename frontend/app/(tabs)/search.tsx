import { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSocialStore } from '../../store/useSocialStore';
import { useCourseStore } from '../../store/useCourseStore';
import { Avatar } from '../../components/ui/Avatar';
import { colors } from '../../constants/theme';

export default function SearchScreen() {
  const router = useRouter();
  const { friends } = useSocialStore();
  const { recentSearches, addRecentSearch } = useCourseStore();
  const [activeTab, setActiveTab] = useState<'courses' | 'players'>('courses');
  const [query, setQuery] = useState('');

  const playerResults = activeTab === 'players' && query ? friends.filter((f) =>
    f.displayName.toLowerCase().includes(query.toLowerCase()) ||
    f.username.toLowerCase().includes(query.toLowerCase())
  ) : [];

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <View style={{ paddingHorizontal: 16, paddingVertical: 12, gap: 12 }}>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <TouchableOpacity
            onPress={() => setActiveTab('courses')}
            style={{
              flex: 1,
              paddingVertical: 8,
              backgroundColor: activeTab === 'courses' ? colors.green.primary : colors.white,
              borderRadius: 8,
              alignItems: 'center',
              borderWidth: activeTab === 'courses' ? 0 : 1,
              borderColor: colors.gray.light,
            }}
          >
            <Text style={{ color: activeTab === 'courses' ? colors.white : colors.charcoal, fontWeight: '600' }}>
              Courses
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveTab('players')}
            style={{
              flex: 1,
              paddingVertical: 8,
              backgroundColor: activeTab === 'players' ? colors.green.primary : colors.white,
              borderRadius: 8,
              alignItems: 'center',
              borderWidth: activeTab === 'players' ? 0 : 1,
              borderColor: colors.gray.light,
            }}
          >
            <Text style={{ color: activeTab === 'players' ? colors.white : colors.charcoal, fontWeight: '600' }}>
              Players
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderRadius: 8, paddingHorizontal: 12 }}>
          <Ionicons name="search" size={20} color={colors.gray.dark} />
          <TextInput
            placeholder={activeTab === 'courses' ? 'Search courses...' : 'Search players...'}
            value={query}
            onChangeText={setQuery}
            style={{ flex: 1, paddingVertical: 12, paddingLeft: 8, fontSize: 14 }}
          />
        </View>
      </View>

      {activeTab === 'players' && (
        <FlatList
          data={playerResults}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => router.push(`/player/${item.id}`)}
              style={{ paddingHorizontal: 16, paddingVertical: 12, borderBottomColor: colors.gray.light, borderBottomWidth: 1 }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Avatar uri={item.avatarUrl} size="md" />
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 14, fontWeight: '600', color: colors.charcoal }}>
                    {item.displayName}
                  </Text>
                  <Text style={{ fontSize: 12, color: colors.gray.dark }}>
                    @{item.username} • {item.handicap} HC
                  </Text>
                </View>
                <Text style={{ fontSize: 12, fontWeight: '600', color: colors.green.primary }}>
                  {item.totalCoursesPlayed} played
                </Text>
              </View>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            query ? (
              <View style={{ alignItems: 'center', paddingVertical: 40 }}>
                <Text style={{ color: colors.gray.dark }}>No results found</Text>
              </View>
            ) : (
              <View style={{ paddingHorizontal: 16, paddingVertical: 20 }}>
                {recentSearches.length > 0 && (
                  <>
                    <Text style={{ fontSize: 14, fontWeight: '600', color: colors.charcoal, marginBottom: 12 }}>
                      Recent
                    </Text>
                    {recentSearches.map((search) => (
                      <TouchableOpacity
                        key={search}
                        onPress={() => setQuery(search)}
                        style={{ paddingVertical: 8 }}
                      >
                        <Text style={{ color: colors.gray.dark }}>{search}</Text>
                      </TouchableOpacity>
                    ))}
                  </>
                )}
              </View>
            )
          }
        />
      )}

      {activeTab === 'courses' && (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Ionicons name="search" size={48} color={colors.gray.light} />
          <Text style={{ fontSize: 14, color: colors.gray.dark, marginTop: 12 }}>
            Search courses by name or location
          </Text>
        </View>
      )}
    </View>
  );
}
