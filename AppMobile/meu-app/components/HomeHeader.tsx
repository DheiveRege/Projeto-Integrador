import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { BlurView } from 'expo-blur'

const HomeHeader = () => {

    let seu_nome = 'Joaozinho da xj6'
    return (
        <View style={styles.preenchimento}>
            <BlurView style={styles.FakeTab} intensity={80} tint='dark'>

                <Image
                    style={styles.img}
                    source={require('../assets/perfil.png')}>
                </Image>

                <View style={styles.subHeader}>
                    <Text style={styles.textHeader}>{seu_nome}</Text>
                    <View style={styles.divBtnHeader}>
                    </View>
                </View>

            </BlurView>
        </View>
    )
}

export default HomeHeader

const styles = StyleSheet.create({
    preenchimento: {
        justifyContent: 'center',
        alignItems: 'center',
    },

    FakeTab: {
        flexDirection: 'row',
        height: 75,
        width: '100%',

        padding: 10,
        gap: 10,

        justifyContent: 'flex-start',
        alignItems: 'center',

        borderWidth: 1,
        borderColor: 'grey',
        borderRadius: 45,
        overflow: 'hidden',

        boxShadow: '-4px -2px 6px 0px rgba(255, 255 ,255, 0.1)'

    },
    subHeader: {
        flexDirection: 'column',
        backgroundColor: ''
    },
    divBtnHeader: {
    },

    img: {
        width: 60,
        height: 60,

        borderRadius: 50,
        borderColor: 'white',
        borderWidth: 1,
    },

    textHeader: {
        fontFamily: 'arial',
        color: 'whitesmoke',
        fontWeight: '500',

        fontSize: 16
    },
    textYellow: {
        fontFamily: 'arial',
        color: '#D4B45E'
    },

})