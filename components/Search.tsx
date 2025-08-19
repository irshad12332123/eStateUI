import icons from '@/constants/icons';
import { router, useLocalSearchParams, usePathname } from 'expo-router';
import React, { useState } from 'react';
import { Image, TextInput, TouchableOpacity, View } from 'react-native';
import { useDebouncedCallback } from 'use-debounce';

const Search = () => {
  const path = usePathname();
  const params = useLocalSearchParams<{query?: string}>();

  const [search, setSearch] = useState(params.query || '');

  const debouncedSearch = useDebouncedCallback((text: string) => {
  router.setParams({ query: text });  
  }, 500);

  const handleSearch = (text: string) => {
    setSearch(text);
    debouncedSearch(text);
    // You can add logic here to handle the search, like fetching results based on the query
  };
  return (
    <View className='flex items-center justify-between px-4 bg-accent-100 flex-row rounded-lg w-full border-primary-100 mt-5 py-2'>
      <View className='flex-1 flex flex-row items-center justify-start z-50'>
        <Image  source={icons.search} className='size-5'/>
        <TextInput 
        value={search}
        onChangeText={handleSearch}
        placeholder='Search for properties, locations, etc.'
        className='text-sm font-rubik text-black-300 ml-2 flex-1'
        />
      </View>
      <TouchableOpacity className=''>
        <Image source={icons.filter} className='size-5'/>
      </TouchableOpacity>
    </View>
  )
}

export default Search