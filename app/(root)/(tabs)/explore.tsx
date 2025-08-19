
import { Card } from "@/components/Cards";
import Filters from "@/components/Filters";
import NoResults from "@/components/NoResults";
import Search from "@/components/Search";
import icons from "@/constants/icons";
import { getProperties } from "@/lib/appwrite";
import { useAppwrite } from "@/lib/useAppwrite";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { Image, Text, TouchableOpacity } from "react-native";

import { ActivityIndicator, FlatList, SafeAreaView, View } from "react-native";

export default function Index() {

  const cardHandlePress = (id: string) => {
    router.push(`/properties/${id}`);
  }

  const params = useLocalSearchParams<{query?: string; filter?:string}>();

    const { data, loading, refetch} = useAppwrite({ fn: getProperties, params: { query: params.query!, filter: params.filter!, limit: 6 }, skip: true});

    useEffect(() =>{
        refetch(
         {
          filter: params.filter!,
          query: params.query!,
          limit: 20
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
        <View className="px-5 mt-5">

          <View className="flex flex-row justify-between items-center mt-5">

            <TouchableOpacity onPress={() => router.back()} className="flex flex-row bg-primary-200 rounded-full size-11 items-center justify-center">
              <Image source={icons.backArrow} className="size-5"/>
            </TouchableOpacity>
            <Text className="text-xl font-rubik-bold text-black-300">Explore</Text>
          </View>
          <Search />

          <View className="mt-5">
            <Filters />
            <Text className="text-xl font-rubik-bold text-black-300 mt-5">Found {data?.length} properties</Text>

          </View>
        </View>
      }
       />
          
      
    </SafeAreaView>
  );
}
