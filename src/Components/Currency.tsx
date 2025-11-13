import { View, Text } from 'react-native'
import React from 'react'

const Currency = (value:string) => {
  return (
    <View>
      <Text>₹ {value}</Text>
    </View>
  )
}

export default Currency