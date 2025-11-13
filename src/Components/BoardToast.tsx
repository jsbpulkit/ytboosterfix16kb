import { View, Text } from 'react-native'
import React from 'react'
import LoadingScreen from './LoadingScreen';
import { useFonts } from 'expo-font';

const BoardToast = ({title}:{title:string}) => {
  let [fontsLoaded] = useFonts({
    'Orbitron': require('../Assets/Fonts/Orbitron-VariableFont_wght.ttf'), // replace with your font path
  });

  if (!fontsLoaded) {
    return <LoadingScreen />;
  }

  return (
    <View style={{position:"absolute",bottom:20,zIndex:999,padding:40,width:"100%"}}>
      <View style={{backgroundColor:"red",paddingVertical:15,paddingHorizontal:20}}>
            <Text style={{color:"white",fontSize:21,fontWeight:"bold",letterSpacing:4,fontFamily:"Orbitron"}}>{title}</Text>
      </View>
    </View>
  )
}

export default BoardToast