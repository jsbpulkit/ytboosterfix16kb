import { View, SafeAreaView, Dimensions, Text, TouchableOpacity, Button, Linking } from 'react-native'
import React from 'react'
import HOC from '../../Components/HOC/HOC'
import { StackNavigationProp } from '@react-navigation/stack'
import { ParamListBase, RouteProp } from '@react-navigation/native'
import Img from '../../Components/GlobalImage'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../Redux/Store'
import { logout } from '../../Redux/Slices/AuthSlice'

type Props = {
  navigation: StackNavigationProp<ParamListBase, 'Settings'>,
  route: RouteProp<ParamListBase, 'Settings'>,
  style:RouteProp<ParamListBase, 'Settings'>
}
const Settings:React.FC<Props> = ({ navigation, route, style }) => {
      const dispatch = useDispatch()

      const handleLogout = ()=>{
        dispatch(logout())
      }

      return (
    <SafeAreaView>
      
        <View style={{padding:20,height:style.height,width:Dimensions.get("screen").width,display:"flex"}}>
            <Img source={require('../../Assets/app/logo.png')} width={"100%"} height={230}/>
            <View>
              <Text style={{fontSize:32,textAlign:"center",marginBottom:20,marginTop:20,fontWeight:"600"}}>To Get Full Access</Text>
             <View style={{marginTop:20,marginBottom:20}}>
               <Button onPress={()=>{
                Linking.openURL("https://youtubeboosters.com/")
               }} title='Click Here' />
             </View>
               <View>
            <Text style={{textAlign:"center",marginBottom:20}}>Support</Text>
             <Button onPress={()=>{
                navigation.navigate("Chatus")
               }} title='Chat with us' />
        </View>

            </View>
            <TouchableOpacity style={{marginTop:50,backgroundColor:"red",height:50,alignItems:"center",justifyContent:"center"}} onPress={handleLogout}><Text style={{textAlign:"center",fontSize:18,color:"white",fontWeight:"bold"}}>Logout</Text></TouchableOpacity>
            <Text style={{textAlign:"center"}}>2025 Version</Text>
        </View>
    </SafeAreaView>
  )
}

export default HOC(Settings)