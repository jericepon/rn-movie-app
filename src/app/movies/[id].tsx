import { useIsFocused, useLocalSearchParams } from 'expo-router';
import { Text } from 'react-native';
import Animated, { SharedTransition, SharedTransitionBoundary } from 'react-native-reanimated';

export default function MovieDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const fastTransition = SharedTransition.duration(250);
  const isFocused = useIsFocused()
  return (
    <SharedTransitionBoundary isActive={isFocused}>
      <Animated.View
        sharedTransitionTag={`item-${id}`}
        sharedTransitionStyle={fastTransition}
      >
        <Animated.Image
          source={{
            uri: 'https://plus.unsplash.com/premium_photo-1668774097940-f36dfdaee149?q=80&w=1548&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
          }}
          style={{ width: '100%', height: 320, borderRadius: 0 }}
        />
        <Text className='text-primary text-2xl font-bold mt-5 mb-3 mx-auto'>{`movie-poster-${id}`}</Text>
      </Animated.View>
    </SharedTransitionBoundary>
  );
}
