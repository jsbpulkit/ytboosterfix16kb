import { View, Text, Image, SafeAreaView, TouchableOpacity, Alert, Dimensions } from 'react-native'
import React, { useEffect, useState } from 'react'
import { AuthLoginAction } from '../../Api/Routes/Auth/Auth'
import { login } from '../../Redux/Slices/AuthSlice'
import { useDispatch, useSelector } from 'react-redux'
import { GoogleSignin } from '@react-native-google-signin/google-signin';




const LoginScreen = () => {
  const dispatch = useDispatch()
  
  useEffect(() => {
    GoogleSignin.configure({
      webClientId: '74083613652-rnnks1djgeia1joa2mk42ob6pjbfidhm.apps.googleusercontent.com',
      offlineAccess:true,
      forceCodeForRefreshToken:false
    });
  }, []);

  const handleSignIn = async () => {
    // AuthLoginAction({email:"mssoftpc.com@gmail.com",onSuccess:(res)=>{
    //   dispatch(login({user:res}));
    // }});
    // return; 
    try {
      const user:{data:any} = await GoogleSignin.signIn();
      const {email,name,photo} = user?.data?.user || {}
      const {idToken} = user.data || {}
      if(email){
        AuthLoginAction({email:email,onSuccess:(res)=>{
          dispatch(login({user:res}));
        }});
      }
    } catch (error:any) {
      console.error(error);
      Alert.alert("Login Failed",String(error.toString()))
    }
  };
     

  return (
    <SafeAreaView style={{flex:1,backgroundColor:"white",height:Dimensions.get("screen").height}}>
        <View style={{padding:20,alignItems:"center",marginTop:"auto",marginBottom:"auto",justifyContent:"space-between"}}>
            <View style={{flexDirection:"column",justifyContent:"center",alignItems:"center"}}>
                <Image source={require("../../Assets/app/logo.png")} style={{width:400,height:300}}/>
                <View>
                    <TouchableOpacity onPress={handleSignIn} style={{alignItems:"center",marginTop:0}}>
                        <Image source={require('../../Assets/app/googleLogin.png')} style={{width:300,height:70}} />
                    </TouchableOpacity>
                </View>
            </View>
             <View style={{justifyContent:"center",alignItems:"center",}}>
              <Text>Powered by</Text>
              <Text>Youtubeboosters.com</Text>
            </View>
        </View>
    </SafeAreaView>
  )
}

export default LoginScreen