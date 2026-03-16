import { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useUserStore } from '../../store/useUserStore';
import { CourseRankItem } from '../../components/course/CourseRankItem';
import { colors } from '../../constants/theme';

export default function MyListScreen() {
  const router = useRouter();
  const { currentUser } = useUserStore();
  const [activeTab, setActiveTab] = useState<'played' | 'want_to_play' | 'dreaming_of'>('played');

  const getEntries = () => {
    return currentUser.entries.filter((e) => e.status === activeTab);
  };

  const entries = getEntries();
  const playedCount = currentUser.entries.filter((e) => e.status === 'played').length;

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <View style={{ paddingHorizontal: 16, paddingVertical: 12 }}>
        <View style={{ flexDirection: 'row', gap: 8, marginBottom: 12 }}>
          {(['played', 'want_to_play', 'dreaming_of'] as const).map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={{
                flex: 1,
                paddingVertical: 8,
                backgroundColor: activeTab === tab ? colors.green.primary : colors.white,
                borderRadius: 8,
                alignItems: 'center',
                borderWidth: activeTab === tab ? 0 : 1,
                borderColor: colors.gray.light,
              }}
            >
              <Text style={{ color: activeTab === tab ? colors.white : colors.charcoal, fontWeight: '600', fontSize: 12 }}>
                {tab === 'played' ? 'Played' : tab === 'want_to_play' ? 'Want To' : 'Dreaming'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ flexDirection: 'row', gap: 16 }}>
          <View>
            <Text style={{ fontSize: 12, color: colors.gray.dark }}>Played</Text>
            <Text style={{ fontSize: 20, fontWeight: '700', color: colors.charcoal }}>{playedCount}</Text>
          </View>
          <View>
            <Text style={{ fontSize: 12, color: colors.gray.dark }}>States</Text>
            <Text style={{ fontSize: 20, fontWeight: '700', color: colors.charcoal }}>{currentUser.totalStatesPlayed}</Text>
          </View>
          <View>
            <Text style={{ fontSize: 12, color: colors.gray.dark }}>Friends</Text>
            <Text style={{ fontSize: 20, fontWeight: '700', color: colors.charcoal }}>{currentUser.friends.length}</Text>
          </View>
        </View>
      </View>

      <FlatList
        data={entries}
        renderItem={({ item, index }) => (
          <View style={{ paddingHorizontal: 16, marginVertical: 4 }}>
            <CourseRankItem
              rank={index + 1}
              courseName={`Course ${item.courseId}`}
              rating={item.userRating || 7.5}
              vibes={item.vibes || []}
              note={item.note}
            />
          </View>
        )}
        keyExtractor={(item) => item.courseId.toString()}
        contentContainerStyle={{ paddingVertical: 8, paddingBottom: 80 }}
        ListEmptyComponent={
          <View style={{ alignItems: 'center', paddingVertical: 40 }}>
            <Ionicons name="golf" size={48} color={colors.gray.light} />
            <Text style={{ marginTop: 12, color: colors.gray.dark }}>
              {activeTab === 'played' ? 'No courses played yet' : 'Nothing here yet'}
            </Text>
          </View>
        }
      />

      <TouchableOpacity
        onPress={() => router.push('/rate/0')}
        style={{
          position: 'absolute',
          bottom: 20,
          right: 20,
          width: 56,
          height: 56,
          borderRadius: 28,
          backgroundColor: colors.green.primary,
          justifyContent: 'center',
          alignItems: 'center',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.3,
          shadowRadius: 4,
          elevation: 5,
        }}
      >
        <Ionicons name="add" size={28} color={colors.white} />
      </TouchableOpacity>
    </View>
  );
}
