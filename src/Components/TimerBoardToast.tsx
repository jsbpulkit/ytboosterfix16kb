import { View, Text } from 'react-native'
import React from 'react'

const TimerBoardToast = ({title}:{title:string}) => {

  return (
    <View style={{position:"absolute",bottom:100,zIndex:999,padding:40,width:"100%"}}>
      <View style={{backgroundColor:"red",width:120,height:60,borderRadius:100,justifyContent:"center",alignItems:"center"}}>
            <Text style={{color:"white",fontSize:35,fontWeight:"bold",letterSpacing:4,textAlign:"center"}}>{title}</Text>
      </View>
    </View>
  )
}

export default TimerBoardToast