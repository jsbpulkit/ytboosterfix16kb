import React, { useState } from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { toast, Toasts } from '@backpackapp-io/react-native-toast'
import NavigationFlow from './NavigationFlow'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { RootState } from '../Redux/Store'
import { useSelector } from 'react-redux'
import LoadingScreen from '../Components/LoadingScreen'
import UpdateAlert from '../Components/UpdateAlert/UpdateAlert'

const Navigation = () => {
    const {loading} = useSelector((i:RootState) => i.LoaderSlice);
    
  return (
    <SafeAreaProvider>
        <GestureHandlerRootView>
          <NavigationFlow />
          {loading && <LoadingScreen/> }
          {/* <UpdateAlert/> */}
          <Toasts />
    </GestureHandlerRootView>
    </SafeAreaProvider>
  )
}

export default Navigation