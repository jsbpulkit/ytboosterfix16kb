import { View, Text, Dimensions, ScrollView } from 'react-native'
import React from 'react'
import HOC from '../../Components/HOC/HOC'
import WebView from 'react-native-webview'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useDispatch } from 'react-redux'
import { loading } from '../../Redux/Slices/LoaderSlice'

const Chatus = () => {
    const dispatch = useDispatch()
  return (
    <SafeAreaView>
           <ScrollView showsVerticalScrollIndicator={false} >
            <View style={{height:Dimensions.get("screen").height-50,width:Dimensions.get("screen").width}}>
         <WebView 
        source={{uri:"https://tawk.to/chat/6627946ba0c6737bd12f534b/1htbdfh5g"}}
        javaScriptEnabled
        onLoadProgress={({nativeEvent})=>{
            const progress = Math.round(nativeEvent.progress*100)
            if(progress !== 0 && progress < 100){
                dispatch(loading(true))
            }else{
                 dispatch(loading(false))
            }
        }}
      />
      </View>
     </ScrollView>
    </SafeAreaView>
  )
}

export default Chatus