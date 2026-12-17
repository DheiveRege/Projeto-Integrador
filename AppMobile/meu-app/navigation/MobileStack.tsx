import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Login from '../screens/Login'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Register from '../screens/Register';
import Home from '../screens/Home';
import Profile from '../screens/Profile';


const Stack = createNativeStackNavigator();

const MobileStack = () => {
    return (
        <Stack.Navigator initialRouteName="Login">
            <Stack.Screen
                name="Login"
                component={Login}
                options={{
                    title: 'Login', headerShown: false
                }}
            />
            <Stack.Screen
                name="Home"
                component={Home}
                options={{
                    headerShown: false
                }}
            />
            <Stack.Screen
                name="Register"
                component={Register}
                options={{
                    headerShown: false
                }}
            />
            <Stack.Screen
                name="Profile"
                component={Profile}
                options={{
                    headerShown: false
                }}
            />
        </Stack.Navigator>
    )
}

export default MobileStack

const styles = StyleSheet.create({})