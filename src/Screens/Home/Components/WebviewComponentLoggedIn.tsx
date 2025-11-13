import React, { useEffect, useRef, useState } from 'react'
import WebView from 'react-native-webview';
import BoardToast from '../../../Components/BoardToast';
import { Dimensions, Text, View } from 'react-native';
import LoadingScreen from '../../../Components/LoadingScreen';


const WebviewComponentLoggedIn = ({callback}:{callback:(_:boolean)=>void}) => {
    const [msg,setmsg] = useState('Is LoggedIn...')
    const webViewRef = useRef<any|null>(null)
    const [refresh,refreshData] = useState<boolean>(false)

    useEffect(()=>{
      setTimeout(()=>setmsg("Initial Login..."),5000)
    },[])


    const handlePageLoad = (syntheticEvent:any) => {
      const { nativeEvent } = syntheticEvent;
      let url = nativeEvent.url;
      if(url.includes('youtube.com')){
        setmsg("LoggedIn Success...")
        setTimeout(()=>callback(true),3000)
      }
    }
    

  return (
    <View style={{width:Dimensions.get("screen").width,height:Dimensions.get('screen').height-100}}>
        <WebView
        ref={webViewRef}
        source={{ uri:`https://accounts.google.com/ServiceLogin?service=youtube` }} 
        style={{ flex:1 }} 
        onLoad={handlePageLoad}
        onLoadProgress={()=><LoadingScreen/>}
        domStorageEnabled={true}
        thirdPartyCookiesEnabled={true}
        sharedCookiesEnabled={true} // ✅ Important for WebView to use stored cookies
        startInLoadingState
        />
        {msg && <BoardToast title={msg}/> }
    </View>
    
  )
}

export default WebviewComponentLoggedIn

