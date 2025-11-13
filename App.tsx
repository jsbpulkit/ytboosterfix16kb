import React, { useEffect, useState } from 'react';
import { PersistGate } from 'redux-persist/integration/react';
import store, { persisterStore } from './src/Redux/Store';
import { Provider } from 'react-redux'
import Navigation from './src/Navigation/Navigation';
import { StatusBar } from 'expo-status-bar';
import { Text, TouchableOpacity, View } from 'react-native';
import { AuthUpdateAction } from './src/Api/Routes/Auth/Auth';
import Constants from "expo-constants";
import semver from "semver";
import LottieView from 'lottie-react-native';
import { Linking, Button } from "react-native";
import { SelectedRouteProvider } from './src/context/RouteContext';

export default function App() {
  const [update,setupdate] = useState<string>("1.0.0")                                 // api app version
  const AppVersion:string = String(Constants.expoConfig?.version) || "1.0.0"      // current app version

  useEffect(()=>{
    AuthUpdateAction({
      onSuccess:(v)=>  setupdate(v.app_version)  })
  },[])

  // Update Release
  if(semver.gt(update, AppVersion)){
    return ( <View style={{flex:1}}>
      <View style={{alignSelf:"center",marginTop:"auto",marginBottom:"auto"}}>
        <LottieView source={require("./src/Assets/Lotties/Animation - 1740391365310.json")} style={{width:400,height:400,}} autoPlay loop/>
        <TouchableOpacity onPress={()=>Linking.openURL("http://youtubeboosters.com/?referby=android")} style={{width:200,height:50,alignSelf:"center",marginTop:30,backgroundColor:"red",borderRadius:10,flexDirection:"column"}}><Text style={{color:"white",textAlign:"center",marginTop:"auto",marginBottom:"auto",fontSize:20,fontWeight:500}}>Update</Text></TouchableOpacity>
      </View>
    </View> )
  }

  return (
    <Provider store={store}>
      <SelectedRouteProvider>
      <PersistGate loading={null} persistor={persisterStore}>
         
          <StatusBar   hidden />
          <Navigation/>
      </PersistGate>
      </SelectedRouteProvider>       

    </Provider>
  );
}