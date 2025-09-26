import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/main/HomeScreen';
import GroupChatListScreen from '../screens/main/GroupChatListScreen';
import NotificationScreen from '../screens/notification/NotificationScreen';
import ProfileScreen from '../screens/main/ProfileScreen';
import ParticipationEntry from './_ParticipationEntry';

const Tab = createBottomTabNavigator();
export default function TabNavigator(){
  return (
    <Tab.Navigator screenOptions={{headerShown:false}}>
      <Tab.Screen name="Home" component={HomeScreen}/>
      <Tab.Screen name="Search" component={HomeScreen}/>
      <Tab.Screen name="Participation" component={ParticipationEntry} options={{title:'참여'}}/>
      <Tab.Screen name="Notifications" component={NotificationScreen}/>
      <Tab.Screen name="Profile" component={ProfileScreen}/>
    </Tab.Navigator>
  );
}
