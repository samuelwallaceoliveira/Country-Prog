import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput, 
  Image
} from 'react-native';

import axios from 'axios';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../fireBaseConfig';
import { ScrollView } from 'react-native-web';



export default function DetailScreen({navigation, route}) {
  const pais = route.params?.pais
  const name = route.params?.name
  const id = route.params?.id 

  const [dataP, setDataP] = useState(null)
  const [favoritado, setFavoritado] = useState(null)
  
  useEffect(()=>{
    getCountryID()

    if(id){
    setFavoritado(true)
  }

  },[])

  const getCountryID = async ()=>{
    try{
      if(pais){
      const response = await axios.get(`https://restcountries.com/v3.1/name/${pais.name.common}`)
      setDataP(response.data[0])
      }
      if(name){
        const response2 = await axios.get(`https://restcountries.com/v3.1/name/${name}`)
        setDataP(response2.data[0])
      }
      
    }catch(error){
      alert("Deu pau no get")
    }
  }

    if (!dataP) {

    return (
      <View style={styles.container}>
        <Text>Carregando...</Text>
      </View>
    );

  }

  const favoritar = async () =>{
    

    try{
      await axios.post("http://192.168.3.16:3000/countryNames",{
        name: dataP.name.common,
        capital: dataP.capital,
        flags : dataP.flags.png

      })
      setFavoritado(true)
      alert("favoritado")
      navigation.navigate("Favoritos")
    }catch(error){
      alert("salvou o nome não brother")
      
    }
  }


  const deletar = async () =>{
    

    try{
      await axios.delete(`http://192.168.3.16:3000/countryNames/${id}`)
      setFavoritado(false)
      alert("deletado")
      navigation.navigate("Favoritos")
    }catch(error){
      alert("Deletou não meu bom!")
      
    }
  }

    return(
    <View style = {styles.container}>
        <Image source ={{ uri: dataP.flags.png}} 
        style={{
        width: 80,
        height: 50
      }}/>
        <Text>{dataP.name.common}</Text>
        <Text>{dataP.translations.por.official}</Text>
        <Text>{dataP.capital ? dataP.capital[0] : "Sem capital"}</Text>
        <Text>{dataP.population}</Text>
        <Text>{dataP.region}</Text>
        <Text>{dataP.subregion}</Text>
        <Text>{dataP.continents}</Text>
        <Text>{Object.values(dataP.languages).join(", ")}</Text>
        <Text>{dataP.timezones[0]}</Text>
        
        {
          favoritado 
          ? (
            <TouchableOpacity onPress={()=>{deletar()}}><Text>país favoritado</Text></TouchableOpacity>
          )
          :(
            <TouchableOpacity onPress={()=>{favoritar()}}><Text>Adicionar aos favoritos</Text></TouchableOpacity>
          )
        }
        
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

