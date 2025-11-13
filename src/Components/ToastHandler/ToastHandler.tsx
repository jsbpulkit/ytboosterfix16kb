import React from 'react'
import { Text, View } from 'react-native'
import LottieView from 'lottie-react-native'
import { toast, ToastPosition } from '@backpackapp-io/react-native-toast';


const ToastSuccess = (text:string)=>toast.success(text,{
    position:ToastPosition.TOP,
    width:220,
    duration:3000,
    customToast:(toastr:any)=>{
      return <View style={{
        borderRadius:40,
        height:toastr.height,
        width:toastr.width,
        backgroundColor:"white",
        paddingHorizontal:20,
        alignItems:"center",
        flexDirection:"row",
        gap:10
      }}>
        <View style={{width:"20%"}}>
        <LottieView source={require('./lottieicons/Animation-1723626572732.json')} style={{width:30,height:30}} autoPlay loop />
        </View>
        <Text style={{color:"black",textAlign:"left",fontSize:18}}>{toastr.message}</Text>
      </View>
    }
  })

//   error
const ToastError = (text:string)=>toast.success(text,{
    position:ToastPosition.TOP,
    width:220,
    duration:3000,
    customToast:(toastr:any)=>{
      return <View style={{
        borderRadius:40,
        height:toastr.height,
        width:toastr.width,
        backgroundColor:"white",
        paddingHorizontal:20,
        alignItems:"center",
        flexDirection:"row",
        gap:10
      }}>
        <View style={{width:"20%"}}>
        <LottieView source={require('./lottieicons/Animation - 1723630311372.json')} style={{width:30,height:30}} autoPlay loop />
        </View>
        <Text style={{color:"black",textAlign:"left",fontSize:18}}>{toastr.message}</Text>
      </View>
    }
  })

//   warning
const ToastWarning = (text:string)=>toast.success(text,{
    position:ToastPosition.TOP,
    width:220,
    duration:3000,
    customToast:(toastr:any)=>{
      return <View style={{
        borderRadius:40,
        height:toastr.height,
        width:toastr.width,
        backgroundColor:"white",
        paddingHorizontal:20,
        alignItems:"center",
        flexDirection:"row",
        gap:10
      }}>
        <View style={{width:"20%"}}>
        <LottieView source={require('./lottieicons/Animation - 1723630550744.json')} style={{width:30,height:30}} autoPlay loop />
        </View>
        <Text style={{color:"black",textAlign:"left",fontSize:18}}>{toastr.message}</Text>
      </View>
    }
  })

//   warning
const ToastLoading = (text:string)=>toast.loading(text,{
  position:ToastPosition.TOP,
  width:220,
  customToast:(toastr:any)=>{
    return <View style={{
      borderRadius:40,
      height:toastr.height,
      width:toastr.width,
      backgroundColor:"white",
      paddingHorizontal:20,
      alignItems:"center",
      flexDirection:"row",
      gap:10
    }}>
      <View style={{width:"20%"}}>
      <LottieView source={require('./lottieicons/Animation - 1723669903016.json')} style={{width:30,height:30}} autoPlay loop />
      </View>
      <Text style={{color:"black",textAlign:"left",fontSize:18}}>{toastr.message}</Text>
    </View>
  }
})

const ToastDissmissed = ()=>toast.dismiss()

export {ToastError,ToastWarning,ToastLoading,ToastDissmissed};
export default ToastSuccess