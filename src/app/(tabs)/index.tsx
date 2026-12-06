import MovieCard from '@/components/MovieCard'
import SearchBar from '@/components/SearchBar'
import { icons } from '@/constrants/icons'
import { images } from '@/constrants/images'
import { fetchMovies } from '@/services/api'
import { useFetch } from '@/services/useFetch'
import { useIsFocused, useRouter } from 'expo-router'
import { useCallback } from 'react'
import { ActivityIndicator, FlatList, Image, RefreshControl, Text, View } from 'react-native'
import { SharedTransitionBoundary } from 'react-native-reanimated'

export default function Index() {
  const router = useRouter()
  const { data: movies, loading: loadingMovie, error: movieError, refetch } = useFetch(() => fetchMovies({
    query: ''
  }))

  const onRefresh = useCallback(() => refetch(), [refetch])
  const isFocused = useIsFocused()
  return (
    <SharedTransitionBoundary isActive={isFocused}>
      <View className='flex-1 bg-primary'>
        <Image source={images.bg} resizeMode={'cover'} className='absolute w-full' />
        <Image source={icons.logo} className='w-12 h-10 mb-5 mt-20 mx-auto' />
        <SearchBar
          placeholder='Search'
          onPress={() => router.push('/search')}
        />
        <Text className='text-lg text-white font-bold mt-5 mb-3 mx-5'>Latest Movies</Text>
        <FlatList
          refreshControl={
            <RefreshControl
              refreshing={loadingMovie}
              onRefresh={onRefresh}
              // Android customization
              colors={['#007AFF', '#34C759']}
              progressBackgroundColor="#FFFFFF"
              // iOS customization
              tintColor="#007AFF"
              title="Pull to refresh..."
              titleColor="#666666"
            />}
          className='flex-1 px-5'
          showsVerticalScrollIndicator
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 100 }}
          data={loadingMovie || movieError ? [] : movies ?? []}
          keyExtractor={(item) => item.id.toString()}
          numColumns={3}
          renderItem={({ item }) => (
            <MovieCard movie={item} />
          )}
          columnWrapperStyle={{
            justifyContent: 'flex-start',
            gap: 20,
            paddingRight: 5,
            marginBottom: 10
          }}
          ListHeaderComponent={
            <View>
              {loadingMovie ? (
                <ActivityIndicator size="large" color="#0000ff" className='mt-10 self-center' />
              ) : movieError ? (
                <Text className='text-red-500 px-5 my-3'>Error: {movieError.message}</Text>
              ) : (
                <View className='flex-1 mt-5'>
                  {/* <SearchBar
                  placeholder='Search'
                  onPress={() => router.push('/search')}
                /> */}
                  {/* <Text className='text-lg text-white font-bold mt-5 mb-3'>Latest Movies</Text> */}
                </View>
              )}
            </View>
          }
        />
      </View>
    </SharedTransitionBoundary>
  )
}
