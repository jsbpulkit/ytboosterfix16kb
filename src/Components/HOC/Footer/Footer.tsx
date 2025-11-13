import { View, Text, TouchableOpacity, Linking  } from 'react-native'
import React from 'react'
import AntDesign from '@expo/vector-icons/AntDesign';
import Feather from '@expo/vector-icons/Feather';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import {  useNavigation  } from '@react-navigation/native';
import Entypo from '@expo/vector-icons/Entypo';
import Fontisto from '@expo/vector-icons/Fontisto';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Footer = () => {
    const {navigate,getState} = useNavigation();
    const state = getState();
    const currentRouteName = state && state.routes[state.index].name;
    const insets = useSafeAreaInsets();
    const marginBottom = insets.bottom || 0;

  return (
    <View style={{position:'absolute',bottom:marginBottom,width:"100%",height:'auto'}}>

    <View style={{display: "flex",alignItems:"center",justifyContent:"space-between",marginTop:0, marginBottom: 2,flexDirection:"row",paddingHorizontal:20, paddingVertical:8, marginHorizontal: 5, backgroundColor: 'white', borderRadius: 30, elevation: 1}}>
                    <TouchableOpacity style={{display: 'flex', alignItems: 'center'}} onPress={()=>navigate('HomeDashboard')}>
                        {
                            currentRouteName === 'HomeDashboard' ? <Entypo name="home" size={26} color="black" /> :
                            <AntDesign name="home" size={26} color="black" />
                        }
                        <Text>Home</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={{display: 'flex', alignItems: 'center'}} onPress={()=>navigate('Dashboard')}>
                        {
                            currentRouteName === 'Dashboard' ? <MaterialIcons name="dashboard" size={26} color="black" /> :
                            <Feather name="grid" size={26} color="black" />
                        }
                        <Text>Campaign</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={{display: 'flex', alignItems: 'center'}} onPress={()=>navigate('Home')}>
                        {
                            currentRouteName === 'Home' ? <AntDesign name="play" size={26} color="black" /> : 
                            <AntDesign name="playcircleo" size={26} color="black" />
                        }
                        <Text>Play</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={{display: 'flex', alignItems: 'center'}} onPress={()=>navigate('Settings')}>
                        {
                            currentRouteName === 'Settings' ? <Fontisto name="player-settings" size={26} color="black" /> :
                            <Feather name="settings" size={26} color="black" />
                        }
                        <Text>Settings</Text>
                    </TouchableOpacity>
                </View>
    </View>

  )
}

export default Footer