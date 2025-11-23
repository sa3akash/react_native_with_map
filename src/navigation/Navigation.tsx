import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import AppStackNavigator from '@navigation/navigator/AppStack'
import AuthStackNavigator from './navigator/AuthStackNavigator'

const Navigation = () => {
  return (
    <NavigationContainer>
      {/* <AppStackNavigator /> */}
        <AuthStackNavigator />
    </NavigationContainer>
  )
}

export default Navigation

