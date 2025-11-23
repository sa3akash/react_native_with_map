import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { Routes } from '@navigation/Routes'
import Signin from '@screens/Signin'
import Signup from '@screens/Signup'

const Stack = createNativeStackNavigator()

const AuthStackNavigator:React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name={Routes.LOGIN} component={Signin} options={{headerShown:false}}/>
      <Stack.Screen name={Routes.REGISTER} component={Signup} options={{headerShown:false}}/>
    </Stack.Navigator>
  )
}

export default AuthStackNavigator

