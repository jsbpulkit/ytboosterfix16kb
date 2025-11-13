import { View, SafeAreaView, Dimensions, FlatList, Text, StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import React, { useCallback, useEffect, useState } from 'react';
import WebviewComponent from './Components/WebviewComponent';
import BoardToast from '../../Components/BoardToast';
import HOC from '../../Components/HOC/HOC';
import { StackNavigationProp } from '@react-navigation/stack';
import { ParamListBase, RouteProp, useFocusEffect } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { RootState } from '../../Redux/Store';
import WebviewComponentLoggedIn from './Components/WebviewComponentLoggedIn';
import { activateKeepAwake, deactivateKeepAwake } from 'expo-keep-awake';

type Props = {
  navigation: StackNavigationProp<ParamListBase, "Home">;
  route: RouteProp<any, any>;
  style: any;
}

const HomeScreen: React.FC<Props> = ({ navigation, route, style }) => {
  const { worker } = useSelector((i: RootState) => i.SettingsSlice);
  const [isToastVisible, setIsToastVisible] = useState(true);
  const [status, setStatus] = useState(false);

  // Keep awake only when this screen is focused
  useFocusEffect(
    useCallback(() => {
      activateKeepAwake(); // prevents sleep
      return () => deactivateKeepAwake(); // cleanup when leaving
    }, [])
  );

  useEffect(() => {
    async function checkRedirect(url: string) {
      try {
        const response = await fetch(url, {
          method: 'GET',
          redirect: 'follow',
        });

        if (response.url.includes("accounts.google.com")) {
          setStatus(false);
        } else {
          setStatus(true);
        }
      } catch (error) {
        console.error('Error fetching the URL:', error);
      }
    }

    // Example usage
    checkRedirect('https://accounts.google.com/ServiceLogin?service=youtube');
  }, []);

  return (
    <View style={{ height: style.height, width: Dimensions.get("screen").width, display: "flex" }}>
      <StatusBar barStyle={'dark-content'} translucent={true} />

      {!status && <WebviewComponentLoggedIn callback={(bool: boolean) => setStatus(bool)} />}
      {status &&
        <FlatList
          data={Array(worker).fill(worker).flat()}
          renderItem={({ item }) => {
            return (
              <View>
                <View style={{ height: Dimensions.get("screen").height, width: Dimensions.get("screen").width, position: "absolute", top: 0, left: 0, backgroundColor: "rgba(0,0,0,.2)", zIndex: 999 }}></View>
                <WebviewComponent />
              </View>
            )
          }}
          keyExtractor={(item) => Math.random().toString()}
          showsVerticalScrollIndicator={false}
          numColumns={1}
          removeClippedSubviews={false}
        />
      }
    </View>
  )
}

export default HOC(HomeScreen);



// import { View, SafeAreaView, Dimensions, FlatList, Text,StatusBar } from 'react-native'
// import { SafeAreaProvider } from 'react-native-safe-area-context'
// import React, { useCallback, useEffect, useState } from 'react'
// import WebviewComponent from './Components/WebviewComponent'
// import BoardToast from '../../Components/BoardToast'
// import HOC from '../../Components/HOC/HOC'
// import { StackNavigationProp } from '@react-navigation/stack'
// import { ParamListBase, RouteProp } from '@react-navigation/native'
// import { useSelector } from 'react-redux'
// import { RootState } from '../../Redux/Store'
// import WebviewComponentLoggedIn from './Components/WebviewComponentLoggedIn'

// type Props = {
//   navigation: StackNavigationProp<ParamListBase, "Home">;
//   route: RouteProp<any, any>;
//   style: any;
// }

// const HomeScreen:React.FC<Props> = ({ navigation, route, style }) => {
//     const {worker} = useSelector((i:RootState)=>i.SettingsSlice)
//     const [isToastVisible, setIsToastVisible] = React.useState(true)
//     const [status,setstatus] = useState(false)

//    useEffect(()=>{
//            async function checkRedirect(url:string) {
//                try {
//                    const response = await fetch(url, {
//                        method: 'GET',
//                        redirect: 'follow' 
//                    });
           
//                    if (response.url.includes("accounts.google.com")) {
//                        setstatus(false)
//                    } else {
//                        setstatus(true)
//                    }
//                } catch (error) {
//                    console.error('Error fetching the URL:', error);
//                }
//            }
           
//            // Example usage
//            checkRedirect('https://accounts.google.com/ServiceLogin?service=youtube');
//        },[])

//       return (
    

//         <View style={{height:style.height,width:Dimensions.get("screen").width,display:"flex"}}>
//                 <StatusBar barStyle={'dark-content'} translucent={true}/>
          
//             {!status && <WebviewComponentLoggedIn callback={(bool:boolean)=>setstatus(bool)}/>}
//             {/* if loggedin then this statement will execute */}
//             {status &&
//             <FlatList
//               data={Array(worker).fill(worker).flat()}
//               renderItem={({ item }) =>{
//                 return (
//                     <View>
//                       <View style={{height:Dimensions.get("screen").height,width:Dimensions.get("screen").width,position:"absolute",top:0,left:0,backgroundColor:"rgba(0,0,0,.2)",zIndex:999}}></View>
//                       <WebviewComponent/>
//                     </View>
//                 )
//               }}
//               keyExtractor={(item) => Math.random().toString()}
//               showsVerticalScrollIndicator={false}
//               numColumns={1}
//               removeClippedSubviews={false}
//               // pagingEnabled
//             />
//             }          
//         </View>
 
//   )
// }

// export default HOC(HomeScreen)