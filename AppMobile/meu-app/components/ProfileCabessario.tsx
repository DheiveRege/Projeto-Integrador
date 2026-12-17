import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const ProfileCabessario = () => {
    return (
        <View style={styles.body}>
            <View style={styles.ViewFoto}>
                <Image style={styles.profile} source={require('../assets/fundao.png')}>
                </Image>
            </View>
            <View style={styles.ViewTextProfile}>
                <Text style={styles.text}>Nome exibido</Text>
                <Text style={styles.textsubName}>Nome da conta original</Text>
            </View>

        </View>
    )
}

export default ProfileCabessario

const styles = StyleSheet.create({
    body: {
        width: '100%',
        height: 300,
        position: 'relative',

        gap: 5,

        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'center',

        borderWidth: 1,
        borderColor: 'white'

    },
    ViewFoto: {
        height: 50,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',

    },
    profile: {
        position: 'absolute',
        top: -50,
        zIndex: 1000,

        width: 100,
        height: 100,

        borderRadius: 50,

    },
    ViewTextProfile: {
        width: '100%',
        height: 245,

        justifyContent: 'flex-start',
        alignItems: 'center',
        flexDirection: 'column',

        gap: 10,
        padding: 5,

        borderWidth: 1,
        borderColor: 'red'

    },


    text: {
        fontFamily: 'arial',
        fontSize: 20,

        color: 'whitesmoke'
    },
    textsubName: {
        fontFamily: 'arial',
        fontSize: 12,


        color: 'rgba(255,255,255,0.2)'
    }
})