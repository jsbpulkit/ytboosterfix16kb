import { View, Text } from 'react-native'
import React from 'react'
import LottieView from 'lottie-react-native'


const UpdateAlert = () => {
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
      <LottieView source={require("../UpdateAlert/Animation - 1733522298976.json")} autoPlay loop style={{width:"100%",height:400}}/>
      <Text style={{fontSize:42,color:"#f00202",fontWeight:"700"}}>Update Required</Text>
      <Text style={{fontSize:22,color:"#07eb69"}}>New Version Available</Text>
    </View>
  )
}

export default UpdateAlert