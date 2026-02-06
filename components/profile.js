import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Text, View,Image} from 'react-native';
import { styles } from '../styles/global';

export default function Profile(){
    return (
        <View style={styles.profileArea}>
            <Text style={{marginRight:'auto',fontSize:25,fontWeight:'600'}}>Gülşen-Tasks</Text>
            <Text style={{fontSize:20,fontWeight:'600'}}>Ömer</Text>
            <Image style={styles.profileImage} source={{uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtcslyuUZ438DmVG-6zQr0AkZwniqDVVSDrQ&s'}}/>
        </View>
    )
}