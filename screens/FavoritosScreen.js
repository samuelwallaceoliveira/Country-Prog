import React, { useCallback, useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput, 
  Image
} from 'react-native';

import axios from 'axios';
import { NavigationContainer, useFocusEffect } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../fireBaseConfig';
import { ScrollView } from 'react-native-web';



export default function FavoritosScreen({navigation}){
  const [namesFav, setNamesFav] = useState([])
  const [fav, setFav] = useState([])

  useFocusEffect(
    useCallback(() => {
      listarFavoritos();
    }, [])
  )
  

  const listarFavoritos = async () =>{
    try{
      const response = await axios.get("http://192.168.3.16:3000/countryNames")
      setNamesFav(response.data)
      
    }catch(error){
      alert("Buscou não chefia")
    }
  }



  return (
  <View>

    {namesFav.map((item, index) => (

      <TouchableOpacity key={index} onPress={() => navigation.navigate("Detail", { name: item.name, id: item.id})}>
      <Text key={index}>
        <Image source ={{ uri: item.flags}} 
        style={{
        width: 80,
        height: 50
      }}/>
        {item.name}
        {item.capital}
        
      </Text>
      </TouchableOpacity>

    ))}

  </View>
)


}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  containerScroll: {
    flex: 1,
    backgroundColor: '#fff',
  },


  input: {
    width: 250,
    height: 40,
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 15,
    paddingHorizontal: 10,
  },


  button: {
    backgroundColor: 'blue',
    padding: 10,
    borderRadius: 5,
  },
});

