import { View, Dimensions, Text, TextInput, TouchableOpacity, ScrollView, StatusBar } from 'react-native'
import React, { useEffect, useState } from 'react'
import HOC from '../../Components/HOC/HOC'
import { StackNavigationProp } from '@react-navigation/stack'
import { ParamListBase, RouteProp } from '@react-navigation/native'
import HomeProfileWidget from './Components/HomeProfileWidget'
import HomeNumberWidget from './Components/HomeNumberWidget'
import HomeBoxWidget from './Components/HomeBoxWidget'
import { ExtensionAction } from '../../Api/Routes/Extension/ExtensionAction'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../Redux/Store'
import AntDesign from '@expo/vector-icons/AntDesign'
import Ionicons from '@expo/vector-icons/Ionicons'
import { workerManager } from '../../Redux/Slices/SettingsSlice'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import Sidebar from './Components/Sidebar'

type Props = {
  navigation: StackNavigationProp<ParamListBase, 'Home'>
  route: RouteProp<any, any>
  style: any
}

type Validator = {
  is_boostup: number
  total_coins: number
  total_workers: number
  wallet_amount: number
}

const HomeDashboard: React.FC<Props> = ({ navigation, route, style }) => {
  const [data, setdata] = useState<Validator>({
    is_boostup: 0,
    total_coins: 0,
    total_workers: 0,
    wallet_amount: 0,
  })

  const userData = useSelector((i: RootState) => i.AuthSlice)
  const user: any = userData
  const { worker, is_boostup } = useSelector((i: RootState) => i.SettingsSlice)
  const dispatch = useDispatch()
  const [refresh, setrefresh] = useState<boolean>(false)
  const [sidebarVisible, setSidebarVisible] = useState(false)

  const insets = useSafeAreaInsets()
  const marginBottom = insets.bottom || 0

  // Fetch extension data
  useEffect(() => {
    ExtensionAction({
      onSuccess: (res) => {
        setdata(res.data)
        if (!Boolean(res.data.is_boostup)) dispatch(workerManager({ is_boostup: false }))
      },
      onFailed: () => setrefresh(!refresh),
    })
  }, [refresh])

  // Manage worker count
  const onClickworkerManager = (arg: string) => {
    let currentValue = Number(worker)
    if (arg === 'plus') {
      if (data.total_workers > currentValue) {
        currentValue = currentValue + 1
      }
    } else {
      if (currentValue > 1) {
        currentValue = currentValue - 1
      }
    }
    dispatch(workerManager({ worker: currentValue, is_boostup }))
  }

  // Toggle Boostup mode
  const handlechangeBoostup = () => {
    if (Boolean(data.is_boostup)) {
      dispatch(workerManager({ is_boostup: !is_boostup }))
    }
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: 20,
          paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight : 0,
          paddingBottom: 100 + marginBottom,
        }}
      >
        {/* Menu Button */}
        <TouchableOpacity
          style={{
            position: 'absolute',
            top: (StatusBar.currentHeight || 0) + 10,
            right: 20,
            zIndex: 1000,
            backgroundColor: '#1F2937',
            padding: 10,
            borderRadius: 8,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            elevation: 5,
          }}
          onPress={() => setSidebarVisible(true)}
        >
          <Ionicons name="menu" size={28} color="#FFFFFF" />
        </TouchableOpacity>

        {/* Profile Section */}
        <HomeProfileWidget
          name={user.user.user.user.name}
          email={user.user.user.user.email}
        />

        {/* Numbers Section */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 40,
          }}
        >
          <HomeNumberWidget title="Coins" price={data.total_coins} currency=" " />
          <HomeNumberWidget title="Wallet" price={data.wallet_amount} />
        </View>

        {/* Workers and Boostup Section */}
        <View style={{ flexDirection: 'row', gap: 10, marginTop: 50 }}>
          <HomeBoxWidget
            value={data.total_workers}
            backgroundColor="rgba(255,234,233,255)"
            color="rgba(255,153,152,255)"
            title="Worker's"
            content="Total Workers"
          />
          <HomeBoxWidget
            onPress={handlechangeBoostup}
            value={data.is_boostup && is_boostup ? 'On' : 'Off'}
            backgroundColor="rgba(237,228,255,255)"
            color={data.is_boostup ? 'rgb(0, 139, 0)' : 'rgba(255,153,152,255)'}
            title="Boostup"
            content={data.is_boostup ? 'Watch at 2x Speed' : 'Boostup not available'}
          />
        </View>

        {/* Worker Selection Section */}
        <View style={{ marginTop: 40 }}>
          <Text style={{ fontWeight: 'bold', fontSize: 23 }}>Select Workers</Text>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              flexWrap: 'wrap',
              width: Dimensions.get('screen').width,
            }}
          >
            <TouchableOpacity
              onPress={() => onClickworkerManager('minus')}
              style={{ width: 60 }}
            >
              <AntDesign name="minussquareo" size={30} color="black" />
            </TouchableOpacity>
            <TextInput
              value={worker.toString()}
              style={{
                width:60,height:60,fontSize:23
              }}
              editable={false}
            />
            <TouchableOpacity
              onPress={() => onClickworkerManager('plus')}
              style={{ width: 60 }}
            >
              <AntDesign name="plussquareo" size={30} color="black" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Sidebar Overlay */}
      <Sidebar
        isVisible={sidebarVisible}
        onClose={() => setSidebarVisible(false)}
        navigation={navigation}
        currentRoute={route.name}
      />
    </View>
  )
}

export default HOC(HomeDashboard)


// import { View, SafeAreaView, Dimensions, Text, TextInput, TouchableOpacity, ScrollView, StatusBar } from 'react-native'
// import React, { useEffect, useState } from 'react'
// import HOC from '../../Components/HOC/HOC'
// import { StackNavigationProp } from '@react-navigation/stack'
// import { ParamListBase, RouteProp } from '@react-navigation/native'
// import HomeProfileWidget from './Components/HomeProfileWidget'
// import HomeNumberWidget from './Components/HomeNumberWidget'
// import HomeBoxWidget from './Components/HomeBoxWidget'
// import { ExtensionAction } from '../../Api/Routes/Extension/ExtensionAction'
// import { useDispatch, useSelector } from 'react-redux'
// import { RootState } from '../../Redux/Store'
// import AntDesign from '@expo/vector-icons/AntDesign';
// import Ionicons from '@expo/vector-icons/Ionicons';
// import { workerManager } from '../../Redux/Slices/SettingsSlice'
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import Sidebar from './Components/Sidebar' 

// type Props = {
//   navigation: StackNavigationProp<ParamListBase, "Home">;
//   route: RouteProp<any, any>;
//   style: any;
// }

// type Validator = {
//   is_boostup:number,
//   total_coins:number,
//   total_workers:number,
//   wallet_amount:number
// }

// const HomeDashboard:React.FC<Props> = ({ navigation, route, style }) => {
//       const [data,setdata] = useState<Validator>({is_boostup:0,total_coins:0,total_workers:0,wallet_amount:0})
//       let userData = useSelector((i:RootState)=>i.AuthSlice)
//       const user:any = userData
//       const {worker,is_boostup} = useSelector((i:RootState)=>i.SettingsSlice)
//       const dispatch = useDispatch()
//       const [refresh,setrefresh] = useState<Boolean>(false)
//       const [sidebarVisible, setSidebarVisible] = useState(false) 

//       const insets = useSafeAreaInsets();
//       const marginBottom = insets.bottom || 0;

//       // Extension Data
//       useEffect(()=>{
//         ExtensionAction({onSuccess:(res)=>{
//           setdata(res.data)
//           if(!Boolean(res.data.is_boostup)) dispatch(workerManager({is_boostup:false}))      
//         },onFailed:()=>setrefresh(!refresh)})
//       },[refresh])

//       const onClickworkerManager = (arg:string)=>{
//             let currentValue = Number(worker)
//             if(arg === 'plus'){
//                if(data.total_workers > currentValue){
//                  currentValue = currentValue+1;
//                }
//             }else{
//               if(currentValue > 1){
//                 currentValue = currentValue-1;
//               }
//             }
//             dispatch(workerManager({worker:currentValue,is_boostup}))
//       }

//       // change status of Boostup
//       const handlechangeBoostup = ()=>{
//         if(Boolean(data.is_boostup)){
//               dispatch(workerManager({is_boostup:!is_boostup}))
//           }
//         }

//       return (
//         <ScrollView showsVerticalScrollIndicator={false}>
//         <View style={{paddingHorizontal:20, paddingTop: StatusBar.currentHeight?StatusBar.currentHeight:0,height:style.height,width:Dimensions.get("screen").width, paddingBottom: 100+marginBottom}}>
//             {/* Menu Button - Top Right */}
//             <TouchableOpacity
//               style={{
//                 position: 'absolute',
//                 top: (StatusBar.currentHeight || 0) + 10,
//                 right: 20,
//                 zIndex: 1000,
//                 backgroundColor: '#1F2937',
//                 padding: 10,
//                 borderRadius: 8,
//                 shadowColor: '#000',
//                 shadowOffset: { width: 0, height: 2 },
//                 shadowOpacity: 0.25,
//                 shadowRadius: 3.84,
//                 elevation: 5,
//               }}
//               onPress={() => setSidebarVisible(true)}
//             >
//               <Ionicons name="menu" size={28} color="#FFFFFF" />
//             </TouchableOpacity>

//             {/* <ScrollView showsVerticalScrollIndicator={false}> */}
              
//             <HomeProfileWidget name={user.user.user.user.name} email={user.user.user.user.email}/>
//             <View style={{flexDirection:"row",alignItems:"center",justifyContent:"space-between",marginTop:40}}>
//                 <HomeNumberWidget title='Coins' price={data.total_coins} currency={' '}/>
//                 <HomeNumberWidget title='Wallet' price={data.wallet_amount} />
//             </View>
//             <View style={{flexDirection:"row",gap:10,marginTop:50}}>
//               <HomeBoxWidget value={data.total_workers} backgroundColor='rgba(255,234,233,255)' color='rgba(255,153,152,255)' title="Worker's" content='Total Workers'/>
//               <HomeBoxWidget onPress={handlechangeBoostup} value={(data.is_boostup && is_boostup) ? "On" : "Off"} backgroundColor='rgba(237,228,255,255)' color={data.is_boostup ? 'rgb(0, 139, 0)' : 'rgba(255,153,152,255)'} title='Boostup' content={data.is_boostup ? 'Watch at 2x Speed':'Boostup not available '}/>
//             </View>
//             <View style={{marginTop:40}}>
//                 <Text style={{fontWeight:"bold",fontSize:23}}>Select Workers</Text>
//                 <View style={{flexDirection:"row",alignItems:"center",flexWrap:"wrap",width:Dimensions.get("screen").width}}>
//                     <TouchableOpacity onPress={()=>onClickworkerManager('minus')} style={{width:60}}><Text><AntDesign name="minussquareo" size={30} color="black" /></Text></TouchableOpacity>
//                     <TextInput value={worker.toString()} style={{width:60,height:60,fontSize:23}} editable={false}/>
//                     <TouchableOpacity onPress={()=>onClickworkerManager('plus')} style={{width:60}}><Text><AntDesign name="plussquareo" size={30} color="black" /></Text></TouchableOpacity>
//                 </View>
//             </View>
//             {/* </ScrollView> */}

//             {/* Sidebar Component */}
//             <Sidebar
//               isVisible={sidebarVisible}
//               onClose={() => setSidebarVisible(false)}
//               navigation={navigation}
//               currentRoute={route.name}
//             />
//         </View>
//             </ScrollView>

//   )
// }

// export default HOC(HomeDashboard)