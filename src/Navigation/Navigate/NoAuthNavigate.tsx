
import React, { useCallback, useEffect, useState } from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import LoginScreen from '../../Screens/Login/LoginScreen';

const NoAuthNavigate = () => {
  const Stack = createStackNavigator();

    return (
      <Stack.Navigator initialRouteName='Login' options={{headerShown:true}} screenOptions={{header:true}}>
        <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{headerShown: false}}
      />
         </Stack.Navigator>
  );
};

export default NoAuthNavigate;