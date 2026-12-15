import { Movie } from '@/types/movies';
import { Client, ID, Query, TablesDB } from 'react-native-appwrite';

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID;
const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID;

// Appwrite client instance for server-side functions
export const appwriteClient = new Client()
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT || '')
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID || '')
  .setPlatform(process.env.EXPO_PUBLIC_APPWRITE_PLATFORM || '');

const database = new TablesDB(appwriteClient);

// Track the searches made by a user
export async function updateSearchCount(query: string, movie: Movie) {
  // check if a record of that search has already been stored
  try
  {
    const result = await database.listRows(DATABASE_ID || '', COLLECTION_ID || '', [
      Query.equal('searchTerm', query),
    ])
    // if a document is found inrement the seachount field
    if (result.rows.length > 0)
    {
      const existingMovie = result.rows[0];

      await database.updateRow(DATABASE_ID || '', COLLECTION_ID || '', existingMovie.$id, {
        count: existingMovie.count + 1
      })
    } else
    {
      await database.createRow({
        databaseId: DATABASE_ID || '',
        tableId: COLLECTION_ID || '',
        rowId: ID.unique(),
        data: {
          title: movie.title,
          searchTerm: query,
          movie_id: movie.id,
          count: 1,
          poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
        },
      });
    }
  } catch (error)
  {
    console.error('Error updating search count:', error);
    throw error;
  }
  // you are here: https://youtu.be/BTfcnxXevm0?list=PLRWUshflrl90&t=8591
  // create a new document in Appwrite database -> 1
}