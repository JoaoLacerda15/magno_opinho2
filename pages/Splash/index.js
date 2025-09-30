import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function SplashScreen() {
    const navigation = useNavigation();

    // Referências para animações
    const mascotOpacity = useRef(new Animated.Value(0)).current;
    const titleOpacity = useRef(new Animated.Value(0)).current;
    const buttonOpacity = useRef(new Animated.Value(0)).current;
    const linkOpacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.sequence([
            Animated.timing(mascotOpacity, {
                toValue: 1,
                duration: 800,
                useNativeDriver: true,
            }),
            Animated.timing(titleOpacity, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
            }),
            Animated.timing(buttonOpacity, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
            }),
            Animated.timing(linkOpacity, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    return (
        <View style={styles.container}>
            <Animated.View style={[{ opacity: mascotOpacity },styles.mascotContainer]}>
                <Image
                    source={require('../../assets/mascots.png')}
                    style={styles.mascot}
                    resizeMode="contain"
                />
            </Animated.View>

            <Animated.View style={{ opacity: titleOpacity }}>
                <Image
                    source={require('../../assets/title.png')}
                    style={styles.title}
                    resizeMode="contain"
                />
            </Animated.View>

            <Animated.View style={{ opacity: buttonOpacity }}>
                <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('SignUp')}>
                    <Text style={styles.buttonText}>Junte-se a nós</Text>
                </TouchableOpacity>
            </Animated.View>

            <Animated.View style={{ opacity: linkOpacity }}>
                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                    <Text style={styles.link}>Já tem uma conta? Entre</Text>
                </TouchableOpacity>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FF0045',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    mascot: {
        width:400,
        height: 400,
        marginBottom: 80,
    },
    title: {
        width: 300,
        height: 100,
        marginBottom: 40,

    },
    button: {
        backgroundColor: '#F77C00',
        paddingVertical: 18,
        paddingHorizontal: 60,
        borderRadius: 30,
        marginBottom: 20,
    },
    buttonText: {
        color: '#ffff',
        fontSize: 20,
        fontFamily: 'Baloo2_700Bold',
    },
    link: {
        color: '#FFFFFF',
        fontSize: 16,
        textDecorationLine: 'underline',
        fontFamily: 'Baloo2_600SemiBold',
    },
});
