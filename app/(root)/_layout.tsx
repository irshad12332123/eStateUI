import { useGlobalContext } from '@/lib/global-provider';
import { Redirect, Slot } from 'expo-router';
import React from 'react';
import { ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const AppLayout = () => {
  const { loading, isLogged } = useGlobalContext();
  if(loading)
  return (
   <SafeAreaView className='bg-white h-full flex-1 items-center justify-center'>
    <ActivityIndicator className='text-primary-300' size={'large'}></ActivityIndicator>
   </SafeAreaView>
  )
  if(!isLogged) {
    return <Redirect href="/sign-in" />
  }

return <Slot />
}
export default AppLayout