import { Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { Routes } from '@navigation/Routes'
import { SafeAreaView } from 'react-native-safe-area-context'

const Signin = () => {

  const navigate = useNavigation()

  return (
    <SafeAreaView>
      <Text>Sign In</Text>
      <TouchableOpacity onPress={() => {
        navigate.navigate(Routes.REGISTER as never)
      }}>
        <Text>Go to Signup</Text>
      </TouchableOpacity>
    </SafeAreaView>
  )
}

export default Signin

const styles = StyleSheet.create({})