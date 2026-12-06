import { icons } from '@/constrants/icons'
import { Movie } from '@/types/movies'
import { Link } from 'expo-router'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import Animated, { SharedTransition } from 'react-native-reanimated'

export default function MovieCard({ movie }: { movie: Movie }) {
  const resolvedPosterUri = movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://placehold.co/600x400/1a1a1a/ffffff.png'
  const fastTransition = SharedTransition.duration(350);
  return (
    <Link href={{ pathname: `/movies/[id]`, params: { id: `${movie.id}` } }} asChild>
      <TouchableOpacity className='flex-1' style={{ maxWidth: '33.333%' }}>
        <Animated.View className='flex-1 bg-primary' sharedTransitionTag={`item-${movie.id}`}
          sharedTransitionStyle={fastTransition}
        >
          <Image source={{
            uri: resolvedPosterUri
          }} className='w-full h-52 rounded-lg' />
        </Animated.View>

        <Text className='text-white text-sm font-bold mt-2' numberOfLines={1}>{movie.title}</Text>
        <View className='flex-row items-center justify-start gap-x-2'>
          <Image source={icons.star} className='size-4' />
          <Text className='text-white text-xs'>{Math.round(movie.vote_average / 2)}</Text>
        </View>
        <Text className='text-white text-xs'>{movie.release_date.split('-')[0]}</Text>
      </TouchableOpacity>
    </Link>
  )
}
