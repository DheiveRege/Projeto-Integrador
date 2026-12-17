import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ProfileHeader from '../components/ProfileHeader'
import ProfileCabessario from '../components/ProfileCabessario'

const Profile = () => {

    return (
        <View style={styles.containerMain}>
            <ProfileHeader />

            <ProfileCabessario />
        </View>
    )
}

export default Profile

const styles = StyleSheet.create({
    containerMain: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'center',

        width: '100%',
        padding: 0,
        fontFamily: 'arial',

        backgroundColor: '#0D1117',
    },

})
