import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import MobileStack from './MobileStack';
import Profile from '../screens/Profile';

const Tab = createBottomTabNavigator();

const AppTabs = () => {
    return (
        <Tab.Navigator screenOptions={{
            tabBarStyle: { backgroundColor: '#242424', height: 80, },
        }}
        >
            <Tab.Screen
                name="main"
                component={MobileStack}
                options={{
                    headerShown: false,
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="home-outline"
                            color={color} size={size}
                        />
                    ),
                }}
            >

            </Tab.Screen>

            <Tab.Screen
                name="Profile"
                component={Profile}
                options={{
                    headerShown: false,
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="person-outline" color={color} size={size} />
                    ),
                }}
            >

            </Tab.Screen>
        </Tab.Navigator>
    )
}

export default AppTabs

const styles = StyleSheet.create({
    footer: {
        justifyContent: 'flex-start',
        alignItems: 'center',


        width: '100%',
        height: 80,

        padding: 4,
        gap: 10,

        flexDirection: 'row',

        borderWidth: 1,
        borderRadius: 10,
        borderColor: 'gray',
        boxShadow: '10px 10px 10px rgba(0,0,0,0.1)',

        backgroundColor: '#242424'
    },
    fundo: {
        backgroundColor: '#0D1117'
    }
})