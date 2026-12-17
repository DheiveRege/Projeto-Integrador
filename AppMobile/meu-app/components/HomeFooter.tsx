import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { AntDesign, Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'
import { BlurView } from 'expo-blur'

interface Props {
    navigation: any
}
const HomeFooter = ({ navigation }: Props) => {
    return (
        <View style={styles.preenchimento}>

            <BlurView tint="dark" intensity={82} style={styles.FakeTab}>

                <TouchableOpacity>
                    <AntDesign name="home" size={26} color="white" />
                </TouchableOpacity>

                <TouchableOpacity>
                    <MaterialCommunityIcons name="movie-open-play" size={28} color="white" />
                </TouchableOpacity>

                <TouchableOpacity >
                    <AntDesign name="plus-circle" size={28} color="white" />
                </TouchableOpacity>

                <TouchableOpacity>
                    <Feather name="send" size={26} color="white" />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
                    <Ionicons name="person-circle-outline" size={30} color="white" />
                </TouchableOpacity>

            </BlurView>

        </View>
    )
}

export default HomeFooter

const styles = StyleSheet.create({
    preenchimento: {
        justifyContent: 'center',
        alignItems: 'center',
    },

    FakeTab: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',

        height: 70,
        width: '100%',
        padding: 10,

        borderWidth: 1,
        borderColor: 'grey',
        borderRadius: 45,

        overflow: 'hidden',

        boxShadow: '-4px -2px 6px 0px rgba(255, 255 ,255, 0.1)'
    }
})