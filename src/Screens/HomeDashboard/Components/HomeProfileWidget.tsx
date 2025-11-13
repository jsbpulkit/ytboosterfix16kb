import { View, Text } from 'react-native'
import React from 'react'
import Img from '../../../Components/GlobalImage'

interface Validator {
  name: string,
  email:string
}

const HomeProfileWidget = ({name,email}:Validator) => {
  return (
    <View style={{}}>
        <Img source={require('../../../Assets/avatar.jpg')} width={80} height={80} borderRadius={100}/>
        <View style={{marginTop:15}}>
            <Text style={{fontWeight:"bold",fontSize:27,fontFamily:"notoserif"}}>Hi, {name}</Text>
            <Text style={{fontSize:20,fontFamily:"notoserif"}}>{email}</Text>
            <Text style={{fontWeight:"normal",fontSize:20}}>What's your target today ?</Text>
        </View>
    </View>
  )
}

export default HomeProfileWidget