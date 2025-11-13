import { View, SafeAreaView, Dimensions, Text, Platform } from "react-native";
import React, { useRef, useState } from "react";
import BoardToast from "../../Components/BoardToast";
import HOC from "../../Components/HOC/HOC";
import { StackNavigationProp } from "@react-navigation/stack";
import { ParamListBase, RouteProp } from "@react-navigation/native";
import WebView from "react-native-webview";
import LoadingScreen from "../../Components/LoadingScreen";
import { useSelector } from "react-redux";
import { RootState } from "../../Redux/Store";
import { useSelectedRoute } from "../../context/RouteContext";

// import { Dimensions } from 'react-native';


type Props = {
  navigation: StackNavigationProp<ParamListBase, "Home">;
  route: RouteProp<any, any>;
  style: any;
}

const Dashboard: React.FC<Props> = ({ navigation, route, style }) => {

const { width } = Dimensions.get('window');

const isMobile = Platform.OS === 'ios' || Platform.OS === 'android';

  const {selectedRoute} = useSelectedRoute()
  const webViewRef = useRef(null)
  const [msg,setmsg] = useState<string>('')
  const {user} = useSelector((i:RootState)=>i.AuthSlice)
  let currentUser:any = user
  currentUser = currentUser.user.user
  // console.log("currentUser",currentUser)
  // console.log("currentUser",currentUser.package)




  const injectedJavascript = (args:any)=>{
    return `
        (function(){

          // console handle
          consoledata = console.log;
          console.log = function(message){
            consoledata(message)
            window.ReactNativeWebView.postMessage(message);
          }
        })()
    `
  }

  const handleMessage = (event)=>{
    const message = event.nativeEvent.data;
    // const msg = JSON.parse(message)
    console.log('Message from WebView: ', message); // Log the message in the terminal
    setmsg(message)
  }

  const errorHandler = (syntheticEvent) => {
    const { nativeEvent } = syntheticEvent;
    console.error('Error is ==>: ', nativeEvent);
  }

  const injectedCSS = `
  const style = document.createElement('style');
  style.innerHTML = \`
    ul li:first-child {
      color: red;
      font-weight: bold;
      background-color: #f0f0f0;
    }
  \`;
  document.head.appendChild(style);
  true; // note: this is required to prevent warnings
`;


const token = encodeURIComponent(
  JSON.stringify({
    email: currentUser.email,
    name: currentUser.name,
    page: selectedRoute,
    device: true,
  })
);

console.log(`https://youtubeboosters.com?token=${token}`)


  return (
    // <SafeAreaView style={{ backgroundColor: "black" }}>
    <SafeAreaView>
      <View
        style={{
          height: style.height,
          width: Dimensions.get("screen").width,
          display: "flex",
         
          
        }}
      >
        <WebView
          ref={webViewRef}
          source={{ uri: `https://youtubeboosters.com?token=${token}` }}
          
          // source={{ uri: `https://4z65m2qr-3000.inc1.devtunnels.ms?token=${token}` }}
          style={{ flex: 1, margin: 0, padding: 0 }}
          // injectedJavaScript={injectedJavascript(currentUser)}
          domStorageEnabled={true}
          thirdPartyCookiesEnabled={true}
          injectedJavaScript={injectedCSS}
          onMessage={handleMessage}
          userAgent='Mozilla/5.0 (Macintosh; Intel Mac OS X 14_7_2) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4.1 Safari/605.1.15'
          onLoadProgress={()=><LoadingScreen/>}
          onShouldStartLoadWithRequest={(event) => true}
        />
      </View>


      {/* {msg !== 'undefined' && <BoardToast title={msg}/> } */}
    </SafeAreaView>
  );
};

export default HOC(Dashboard);
