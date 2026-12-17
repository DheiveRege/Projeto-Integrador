
import { StyleSheet, Text, TextInput, TouchableOpacity, View, Image } from 'react-native'
import React, { useState } from 'react'
import { BlurView } from 'expo-blur';

const Login = ({ navigation }: any) => {
    const [desto, setDesto] = useState('');

    return (
        <View style={styles.containerMain}>

            <Image style={styles.imageLogo} source={require('../assets/icon.png')}></Image>

            <View style={styles.containerTitle}>
                <Text style={styles.titleCrash}>
                    Crash
                </Text>
                <Text style={styles.titleGuardian}>
                    Guardian
                </Text>
            </View>

            <View
                style={styles.cardLogin}>

                <View style={styles.containerLabel}>
                    <Text style={styles.textLabel}>Gmail</Text>
                </View>

                <TextInput
                    style={styles.inputLogin}
                    onChangeText={(text) => setDesto(text)}
                    placeholder='Digite seu E-mail'>
                </TextInput>

                <View style={styles.containerLabel}>
                    <Text style={styles.textLabel}>Senha</Text>
                </View>

                <TextInput
                    style={styles.inputLogin}
                    secureTextEntry={true}
                    onChangeText={(text) => setDesto(text)}
                    placeholder='Digite sua senha'>
                </TextInput>

                <View style={styles.containerLink}>
                    <TouchableOpacity
                        onPress={() => navigation.navigate('Register')}
                    >
                        <Text style={styles.textLink}>Não tem uma conta?</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.containerButton}>
                    <TouchableOpacity
                        onPress={() => navigation.navigate('Home')}
                        style={styles.buttonLogin}
                    >
                        <Text style={styles.textButton}>
                            Login
                        </Text>
                    </TouchableOpacity>
                </View>

            </View >
        </View>
    )
}

export default Login

const styles = StyleSheet.create({
    background: {
        position: 'absolute',
        width: '100%',
        height: '100%',
    },

    containerMain: {
        flex: 1,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'arial',
        gap: 5,
        backgroundColor: '#0D1117',
    },
    cardLogin: {
        justifyContent: 'center',
        alignItems: 'center',

        width: 350,
        height: 400,

        padding: 10,
        gap: 5,

        borderRadius: 22,

        boxShadow: '-2px -1px 3px rgba(0, 0, 120, 0.1)',
        color: '#0D1117'
    },
    containerButton: {
        width: '100%',
        gap: 20,
    },
    containerTitle: {
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },

    textLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#D6D6D6'
    },
    textLink: {
        fontFamily: 'arial',
        textDecorationLine: 'underline',
        textDecorationColor: '#D6D6D6whitesmoke',
        color: '#D6D6D6'
    },
    titleCrash: {
        fontSize: 24,
        fontWeight: '600',
        color: '#D6D6D6'
    },
    titleGuardian: {
        fontSize: 24,
        fontWeight: '600',
        color: '#B2EBF2'
    },

    inputLogin: {
        width: '100%',
        height: 46,
        fontWeight: '600',
        borderColor: '#64748B',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 10,
        color: '#D6D6D6',
        backgroundColor: '#1E293B'
    },

    containerLabel: {
        width: '100%',
        alignItems: "flex-start",
        color: '#D6D6D6'
    },
    containerLink: {
        width: '100%',
        height: 50,

        alignItems: "flex-end",


        color: '#D6D6D6'
    },

    imageLogo: {
        width: 200,
        height: 200
    },

    buttonLogin: {
        width: '100%',
        height: 50,

        alignItems: 'center',
        justifyContent: 'center',

        paddingHorizontal: 20,
        paddingVertical: 10,

        borderRadius: 10,

        backgroundColor: '#2563EB',
    },
    textButton: {
        fontSize: 16,
        fontFamily: 'arial',
        fontWeight: '600',
        color: '#D6D6D6'
    }
})
