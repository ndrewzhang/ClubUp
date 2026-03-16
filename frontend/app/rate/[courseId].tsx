import { useLocalSearchParams, useRouter } from 'expo-router';
import { PostRoundSheet } from '../../components/rating/PostRoundSheet';
import { CourseVibe } from '../../types';
import { useUserStore } from '../../store/useUserStore';

export default function RateScreen() {
  const { courseId } = useLocalSearchParams();
  const router = useRouter();
  const { updateEntry } = useUserStore();

  const handleSubmit = (data: {
    rating: number;
    conditionRating: number;
    valueRating: number;
    vibes: CourseVibe[];
    note: string;
  }) => {
    const id = parseInt(courseId as string) || 0;
    updateEntry(id, {
      status: 'played',
      userRating: data.rating,
      conditionRating: data.conditionRating,
      valueRating: data.valueRating,
      vibes: data.vibes,
      note: data.note,
      datePlayed: new Date().toISOString().split('T')[0],
      isPublic: true,
    });
    router.back();
  };

  return (
    <PostRoundSheet
      courseName={`Course ${courseId}`}
      onSubmit={handleSubmit}
      onClose={() => router.back()}
    />
  );
}
