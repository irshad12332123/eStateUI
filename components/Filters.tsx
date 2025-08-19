import { categories } from '@/constants/data';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, Text, TouchableOpacity } from 'react-native';

const Filters = () => {

  const params = useLocalSearchParams<{filter?: string}>();
  const [selectedCategory, setSelectedCategory] = useState(params.filter);

    function handleCategoryPress(category: string) {
    setSelectedCategory(category);
     router.setParams({ filter: category });
    }

  return (
    <ScrollView 
    horizontal 
    showsHorizontalScrollIndicator={false}
    className='mt-3 mb-2'
    >
    {
    categories.map((item, index)=>(
      <TouchableOpacity className={`flex flex-col items-start mr-4 px-4 py-2 rounded-full ${selectedCategory === item.category ? 'bg-primary-300' : 'bg-primary-100'} `}
      key={item.category ?? index}  onPress={() => handleCategoryPress(item.category)}>
        <Text className={`text-sm ${selectedCategory === item.category ? 'text-white mt-0.5 font-rubik-bold': 'text-black-300 font-rubik'}`} >{item.title}</Text>
      </TouchableOpacity>
    ))}
    </ScrollView>
  )
}

export default Filters