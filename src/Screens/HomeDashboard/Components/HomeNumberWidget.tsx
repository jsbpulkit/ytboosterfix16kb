import { View, Text } from 'react-native'
import React from 'react'


type Validator = {
  title:string,
  price:number|string,
  currency?:string
}

const HomeNumberWidget = ({title,price,currency}:Validator) => {
  return (
    <View style={{width:"50%"}}>
      <Text style={{fontWeight:"bold",fontSize:30}}>{!currency && '₹'}{currency && currency} {price}</Text>
      <Text style={{fontWeight:"normal",color:"rgba(0,0,0,.6)",fontSize:19}}>{title}</Text>
    </View>
  )
}

export default HomeNumberWidget