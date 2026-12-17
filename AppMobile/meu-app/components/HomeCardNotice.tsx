import { Image, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'

const images = [
    require('../assets/img-notica-crashGuardian.jpg'),
    require('../assets/img-noticias-crashGuardian2.jpg'),
    require('../assets/img-noticias-crashGuardian3.jpg')
];
const HomeCardNotice = () => {

    const [index, setIndex] = useState(0);
    useEffect(() => {
        const inter = setInterval(() => {
            setIndex((atual) => (atual + 1) % images.length)
        }, 5000)
        return () => clearInterval(inter)
    }, []);

    return (
        <View style={styles.cardNews}>
            <Text style={styles.textCardFoto}>
                Noticias
            </Text>
            <View style={styles.fotoView}>
                <Image style={styles.cardFoto} source={images[index]} resizeMode="cover" >

                </Image>
            </View>
        </View>
    )
}

export default HomeCardNotice

const styles = StyleSheet.create({
    cardNews: {
        width: '100%',
        height: 450,

        gap: 6,


    },

    cardFoto: {
        width: '100%',
        height: 300,

        borderRadius: 25,

        overflow: 'hidden',



    },

    fotoView: {
        borderRadius: 25,

        borderWidth: 1,
        borderColor: 'grey',


    },

    textCardFoto: {
        fontFamily: 'arial',
        fontSize: 24,

        color: 'whitesmoke'
    }

})