import { Tabs } from 'expo-router';
import React from 'react';

import icons from '@/constants/icons';
import { Image, Text, View } from 'react-native';

const TabIcon = ({ focused, icon, title }: { focused: boolean; icon: any; title: string}) => (
    <View className='flex-1 mt-3 flex flex-col items-center'>
      <Image tintColor={focused? '#0061ff': '#666876'} source={icon} className='size-6' resizeMode='contain'/>
      <Text className={
        `${focused ? 'text-primary-300' : 'text-black-200'} text-center text-xs mt-1`}>
         {title} 
         </Text>
    </View>
)
const TabsLayout = () => {
  
  return (
   <Tabs screenOptions={{
    tabBarShowLabel: false,
    tabBarStyle: {
      backgroundColor: '#fff',
      position: 'absolute',
      borderTopColor: '#0061ff1a',
      minHeight: 70,
      borderTopWidth: 1,
    },
   }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          headerShown: false,
           tabBarIcon: ({focused}) => (
            <TabIcon focused={focused} title='Home' icon={icons.home}/>
          )
        }     
      }
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          headerShown: false,
             tabBarIcon: ({focused}) => (
            <TabIcon focused={focused} title='Explore' icon={icons.location}/>
          )
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          headerShown: false,
             tabBarIcon: ({focused}) => (
            <TabIcon focused={focused} title='Profile' icon={icons.person}/>
          )
        }}
      />  
   </Tabs>
  )
}

export default TabsLayout