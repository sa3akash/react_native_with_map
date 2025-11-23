import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import { Routes } from '@navigation/Routes'

const Signup = () => {
    const navigate = useNavigation()
  
  return (
    <SafeAreaView>
          <Text>Sign Up</Text>
          <Pressable onPress={() => {
            navigate.navigate(Routes.LOGIN as never)
          }}>
            <Text>Go to Signin</Text>
          </Pressable>
        </SafeAreaView>
  )
}

export default Signup

const styles = StyleSheet.create({})