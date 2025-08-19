import { Card, FeaturedCards } from "@/components/Cards";
import Filters from "@/components/Filters";
import NoResults from "@/components/NoResults";
import Search from "@/components/Search";
import icons from "@/constants/icons";
import { getLatestProperties, getProperties } from "@/lib/appwrite";
import { useGlobalContext } from "@/lib/global-provider";
import { useAppwrite } from "@/lib/useAppwrite";
import { router, useLocalSearchParams } from "expo-router";
import { User } from "lucide-react-native";
import { useEffect } from "react";

import { ActivityIndicator, FlatList, Image, SafeAreaView, Text, TouchableOpacity, View } from "react-native";

export default function Index() {

  const cardHandlePress = (id: string) => {
    router.push(`/properties/${id}`);
  }

  const {user} = useGlobalContext();
  const params = useLocalSearchParams<{query?: string; filter?:string}>();
console.log('====================================');
console.log('params', params);
console.log('====================================');
  const { data: latestProperties, loading: latestPropertiesLoading } = useAppwrite({ fn: getLatestProperties });
    const { data, loading, refetch} = useAppwrite({ fn: getProperties, params: { query: params.query!, filter: params.filter!, limit: 6 }, skip: true});

    useEffect(() =>{
        refetch(
         {
          filter: params.filter!,
          query: params.query!,
          limit: 6
         }
      )
    }, [params.query, params.filter]);

  return (
    <SafeAreaView className="bg-white h-full">
      <FlatList
      data={data}
      renderItem={({item})=><Card onPress={()=>cardHandlePress(item.$id)} item={item}/>}
      keyExtractor={(item, index) => index.toString()}
      showsVerticalScrollIndicator={false}
      numColumns={2}
      contentContainerStyle={{paddingBottom: 32}}
      columnWrapperClassName="flex gap-5 px-5"
      ListEmptyComponent={
        loading? (
          <ActivityIndicator size="large" className="mt-5 text-primary-300"/>
        ) : <NoResults />
      }
      ListHeaderComponent={
        <View className="px-5">
          <View className="flex flex-row items-center justify-between mt-10">
            <View className="flex flex-row items-center">
              <User />
              <View className="flex flex-col items-start ml-2 justify-center">
                <Text className='text-xs font-rubik text-black-100'>Good Morning</Text>
                <Text className='text-base font-rubik-medium text-black-300'>{user?.name}</Text>
              </View>
            </View>
            <Image source={icons.bell} className="size-6"/>
          </View>
        <Search />

        <View className="my-5">
          <View className="flex flex-row justify-between items-center">
            <Text className="text-xl font-rubik-bold text-black-300">Featured</Text>
            <TouchableOpacity>
            <Text className="text-base font-rubik-bold text-primary-300">See All</Text>
            </TouchableOpacity>
        </View>
        {latestPropertiesLoading ? (
          <ActivityIndicator size="large" className="mt-5 text-primary-300"/>
        ) : !latestProperties || latestProperties.length === 0 ? <NoResults /> : 
        (
          <FlatList 
          data={latestProperties}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({item})=><FeaturedCards onPress={()=>cardHandlePress(item.$id)} item={item}/>}
          keyExtractor={(item, index) => index.toString()}
          bounces={false}
          contentContainerClassName="flex gap-5 mt-3"
          />
        )}
        <FlatList 
        data={[]}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({item})=><FeaturedCards onPress={()=>cardHandlePress(item.$id)} item={item}/>}
        keyExtractor={(item, index) => index.toString()}
        bounces={false}
        contentContainerClassName="flex gap-5 mt-3"
        />
        </View>
            <View className="flex flex-row justify-between items-center">
            <Text className="text-xl font-rubik-bold text-black-300">Our reccomendation</Text>
            <TouchableOpacity>
            <Text className="text-base font-rubik-bold text-primary-300">See All</Text>
            </TouchableOpacity>
        </View>
        <Filters />
      </View>
      }
      >

      </FlatList>
        
      
    </SafeAreaView>
  );
}
