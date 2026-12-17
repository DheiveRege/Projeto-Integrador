import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Footer from '../components/HomeFooter'
import HomeHeader from '../components/HomeHeader'
import HomeCardNotice from '../components/HomeCardNotice'

interface Props {
    navigation: any
}
const Home = ({ navigation }: Props) => {
    return (
        <View style={styles.body}>

            <HomeHeader />

            <HomeCardNotice />

            <View style={styles.emabaixao}>
                <Footer navigation={navigation} />
            </View>



        </View>
    )
}

export default Home

const styles = StyleSheet.create({
    body: {
        flex: 1,

        justifyContent: 'flex-start',

        width: '100%',
        padding: 10,
        gap: '5%',

        backgroundColor: '#0D1117'
    },

    emabaixao: {
        marginTop: 'auto'
    }
})