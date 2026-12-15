import { appwriteClient } from '@/services/appwrite';
import { useState } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';

export default function Profile() {
  const [isPinging, setIsPinging] = useState(false);
  const [pingResult, setPingResult] = useState<{ message: string; success: boolean } | null>(null);

  async function pingAppwrite() {
    setIsPinging(true);
    setPingResult(null);

    try
    {
      await appwriteClient.ping();
      setPingResult({ message: 'Connected to Appwrite successfully.', success: true });
    } catch (error)
    {
      const message = error instanceof Error ? error.message : String(error);
      setPingResult({ message: `Appwrite connection failed: ${message}`, success: false });
    } finally
    {
      setIsPinging(false);
    }
  }

  return (
    <View className="flex-1 bg-primary justify-center px-6">
      <Text className="mb-2 text-2xl font-bold text-white">Appwrite connection</Text>
      <Text className="mb-6 text-base text-gray-300">
        Check that this app can reach your Appwrite project.
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: isPinging }}
        className={`items-center rounded-xl bg-violet-400 px-5 py-4 ${isPinging ? 'opacity-60' : 'active:opacity-80'}`}
        disabled={isPinging}
        onPress={pingAppwrite}
      >
        {isPinging ? (
          <ActivityIndicator color="#151312" />
        ) : (
          <Text className="font-semibold text-primary">Ping Appwrite</Text>
        )}
      </Pressable>
      {pingResult && (
        <Text
          accessibilityRole="text"
          className={`mt-4 text-base ${pingResult.success ? 'text-green-400' : 'text-red-400'}`}
        >
          {pingResult.message}
        </Text>
      )}
    </View>
  )
}
