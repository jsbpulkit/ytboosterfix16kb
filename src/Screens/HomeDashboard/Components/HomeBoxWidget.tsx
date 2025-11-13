import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'

interface validator {
  backgroundColor:string,
  color:string,
  title:string,
  content?:string,
  icon?:string|HTMLElement,
  value:number|string,
  onPress?:()=> void,
}

const HomeBoxWidget = ({backgroundColor,title,content,icon,color,value,onPress}:validator) => {
  return (
    <TouchableOpacity onPress={onPress} style={{backgroundColor:backgroundColor,padding:20,height:250,borderRadius:10,width:"50%"}}>
        <View style={{marginLeft:"auto",width:70,height:70,backgroundColor:"white",justifyContent:"center",alignItems:"center",borderRadius:50}}>
            <Text style={{fontSize:26,fontWeight:"800"}}>{value}</Text>
        </View>
        <View style={{marginTop:"auto"}}>
          <Text style={{color:"black",fontSize:28,fontWeight:"800"}}>{title}</Text>
          <Text style={{color,fontSize:17,fontWeight:"600"}}>{content}</Text>
        </View>
    </TouchableOpacity>
  )
}

export default HomeBoxWidget