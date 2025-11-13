// import React, { useEffect } from 'react';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import { useSelector } from 'react-redux';
// import { Ionicons } from '@expo/vector-icons';
// import {Home, LayoutGrid, CirclePlay, Settings} from 'lucide-react'
// import HomeScreen from '../../Screens/Home/HomeScreen';
// import HomeDashboard from '../../Screens/HomeDashboard/HomeDashboard';
// import Dashboard from '../../Screens/Dashboard/Dashboard';
// import SettingsComp from '../../Screens/Settings/Settings';
// import { BaseToken } from '../../Api/BaseApi';
// import { RootState } from '../../Redux/Store';
// import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

// const Tab = createBottomTabNavigator();

// const UnAuthRoutes = () => {
//   const { user } = useSelector((state: RootState) => state.AuthSlice);
//   const currentUser: any = user;

//   useEffect(() => {
//     BaseToken(currentUser.user.token);
//   }, [currentUser.user]);

//   return (
//     <SafeAreaProvider>
//       <SafeAreaView style={{ flex: 1 }}>

    
//     <Tab.Navigator
//       screenOptions={{
//         headerShown: false, // hide top headers
//         tabBarActiveTintColor: '#007AFF', // active icon & label color
//         tabBarInactiveTintColor: 'gray',
//       }}
//     >
//       <Tab.Screen
//         name="Home"
//         component={HomeDashboard}
//         options={{
//           tabBarLabel: 'Home',
//           tabBarIcon: ({ color, size }) => (
//             <Ionicons name="home-outline" color={color} size={size} />
//           ),
//         }}
//       />
//       <Tab.Screen
//         name="HomeDashboard"
//         component={Dashboard}
//         options={{
//           tabBarLabel: 'Dashboard Home',
//           tabBarIcon: ({ color, size }) => (
//             <Ionicons name="grid-outline" color={color} size={size} />
//           ),
//         }}
//       />
//       <Tab.Screen
//         name="Dashboard"
//         component={HomeScreen}
//         options={{
//           tabBarLabel: 'Play',
//           tabBarIcon: ({ color, size }) => (
//             <Ionicons name="play-circle-outline" color={color} size={size} />
//           ),
//         }}
//       />
//       <Tab.Screen
//         name="Settings"
//         component={SettingsComp}
//         options={{
//           tabBarLabel: 'Settings',
//           tabBarIcon: ({ color, size }) => (
//             <Ionicons name="settings-outline" color={color} size={size} />
//           ),
//         }}
//       />
//     </Tab.Navigator>
//       </SafeAreaView>
//     </SafeAreaProvider>
//   );
// };

// export default UnAuthRoutes;



import React, { useCallback, useEffect, useState } from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import { useDispatch, useSelector } from 'react-redux';
import HomeScreen from '../../Screens/Home/HomeScreen';
import { BaseToken } from '../../Api/BaseApi';
import { RootState } from '../../Redux/Store';
import HomeDashboard from '../../Screens/HomeDashboard/HomeDashboard';
import Settings from '../../Screens/Settings/Settings';
import Dashboard from '../../Screens/Dashboard/Dashboard';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Chatus from '../../Screens/Chatus/Chatus';
import Campaign from '../../Screens/Campaign/Campaign';



type ParamList = {
  Home: undefined;
  HomeDashboard: undefined;
  Dashboard: undefined;
  Settings: undefined;
};



const UnAuthRoutes = () => {
  

  const Stack = createStackNavigator<ParamList>();
  const {user} = useSelector((i:RootState)=>i.AuthSlice)
  const currentUser:any = user
  
  useEffect(()=>{
    BaseToken(currentUser.user.token)
  },[currentUser.user])


    return (
      // <Stack.Navigator initialRouteName='HomeDashboard' options={{headerShown:true}} screenOptions={{header:true}}>
      // <SafeAreaView style={{flex:1,backgroundColor:"white"}}>
            // <SafeAreaProvider>

      <Stack.Navigator initialRouteName='HomeDashboard' screenOptions={{headerShown:false}}>
        <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{headerShown: false, title:"Home"}}
      />
       <Stack.Screen
        name="HomeDashboard"
        component={HomeDashboard}
        options={{headerShown: false, title:"Home Dashboard"}}
      />
      <Stack.Screen
        name="Dashboard"
        component={Dashboard}
        options={{headerShown: false, title:"Dashboard"}}
      />
       <Stack.Screen
        name="Settings"
        component={Settings}
        options={{headerShown: false, title:"Settings"}}
      />
       <Stack.Screen
        name="Chatus"
        component={Chatus}
        options={{headerShown: false}}
      />
         </Stack.Navigator>
            //  </SafeAreaProvider>
            //  </SafeAreaView>
  );
};

export default UnAuthRoutes;