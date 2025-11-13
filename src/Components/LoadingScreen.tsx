import { View, Text } from 'react-native'
import React from 'react'
import LottieView from 'lottie-react-native'

type LoadingScreen = {percentage?:number,media?:boolean}

const LoadingScreen = ({percentage,media}:LoadingScreen) => {
  return (
    <View style={
        { justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(0,0,0,0.5)',
            position: 'absolute',
            zIndex: 9999,
            top: 0,
            right: 0,
            bottom: -25,
            left: 0,
        }
        }>
      {!media ? <LottieView source={require("../Assets/Lotties/Animation - 1729023583209.json")} autoPlay loop style={{width:"100%",height:400}}/>
      :<LottieView source={require("../Assets/Lotties/Animation - 1730205924169.json")} autoPlay loop style={{width:"100%",height:400}}/>}
      {percentage && <Text style={{color:"white",fontSize:20}}>{percentage}</Text>}
    </View>
  )
}

export default LoadingScreen