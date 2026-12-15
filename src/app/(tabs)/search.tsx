import MovieCard from '@/components/MovieCard'
import SearchBar from '@/components/SearchBar'
import { icons } from '@/constrants/icons'
import { images } from '@/constrants/images'
import { fetchMovies } from '@/services/api'
import { updateSearchCount } from '@/services/appwrite'
import { useFetch } from '@/services/useFetch'
import { useIsFocused, useRouter } from 'expo-router'
import { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, Image, Text, View } from 'react-native'
import { SharedTransitionBoundary } from 'react-native-reanimated'

export default function Index() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')

  const fetchSearchMovies = useCallback(
    () => fetchMovies({ query: searchQuery }),
    [searchQuery]
  )
  const { data: movies, loading: loadingMovie, error: movieError, refetch } = useFetch(fetchSearchMovies, false)
  const isFocused = useIsFocused()

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchQuery.trim())
      {
        refetch()

        if(movies?.length > 0 && movies[0]) {
         updateSearchCount(searchQuery, movies[0])
        }
      }
    }, 500)

    return () => clearTimeout(delayDebounceFn)
  }, [searchQuery, movies, refetch])

  return (
    <SharedTransitionBoundary isActive={isFocused}>
      <View className='flex-1 bg-primary'>
        <Image source={images.bg} resizeMode={'cover'} className='absolute w-full' />
        <Image source={icons.logo} className='w-12 h-10 mb-5 mt-20 mx-auto' />
        <SearchBar
          placeholder='Search'
          onPress={() => router.push('/search')}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.trim() && (
          <>
            {!loadingMovie && !movieError && movies?.length > 0 && (
              <Text className='text-lg text-white font-bold mt-5 mb-3 mx-5'>
                {`Search results for `}
                <Text className='uppercase text-accent'>{searchQuery}</Text>
              </Text>
            )}
            <FlatList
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
                  {loadingMovie && <ActivityIndicator size="large" color="#0000ff" className='mt-10 self-center' />}
                  {movieError && <Text className='text-red-500 px-5 my-3'>Error: {movieError.message}</Text>}
                </View>
              }
              ListEmptyComponent={
                !loadingMovie && !movieError ? (
                  <View className='flex-1 mt-5 mx-5'>
                    <Text className='text-lg text-center text-gray-500 px-5 my-3'>No movies found</Text>
                  </View>
                ) : undefined
              }
            />
          </>
        )}
      </View>
    </SharedTransitionBoundary>
  )
}
