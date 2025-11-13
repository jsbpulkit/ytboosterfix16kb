import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import AuthNavigate from './Navigate/AuthNavigate';
import NoAuthNavigate from './Navigate/NoAuthNavigate';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../Redux/Store';

const NavigationFlow = () => {
  const {isAuth} = useSelector((i:RootState) => i.AuthSlice);
  
    return (
      <>
        <NavigationContainer>
          {isAuth ? (
            <>
              <AuthNavigate />
            </>
          ) : (
            <>
              <NoAuthNavigate />
            </>
          )}
        </NavigationContainer>

      </>
    );
  // }
};

export default NavigationFlow;
