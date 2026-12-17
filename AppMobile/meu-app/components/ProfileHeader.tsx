import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { BlurView } from 'expo-blur'

const ProfileHeader = () => {
    let seu_nome = 'Joaozinho da xj6'
    return (
        <View style={styles.body}>
            <BlurView
                style={styles.blurview}
                tint='light'
                intensity={4}
            >
                <Image style={styles.fundao} source={require('../assets/fundao.png')}>
                </Image>


                


            </BlurView>


        </View>
    )
}


export default ProfileHeader

const styles = StyleSheet.create({
    body: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',


    },
    fundao: {
        position: 'absolute',
        width: '100%',
        height: '100%',

    },

    blurview: {
        height: 200,
        width: '100%',
        position: 'relative',

        justifyContent: 'flex-end',
        alignItems: 'center',
        flexDirection: 'column',

        borderEndEndRadius: 20,
        borderEndStartRadius: 20,


    },


    text: {
        fontFamily: 'arial',
        fontSize: 14,
        color: 'whitesmoke'
    }
})