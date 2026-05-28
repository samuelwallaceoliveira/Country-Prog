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




export default function PaisesScreen({navigation, route}) {
  const [seach, setSeach] = useState("")
  const [seachFilterData, setSeachFilterData] = useState([])
  const [data, setData] = useState([])

  useEffect(()=>{
    getCountry()
  },[])


  const getCountry = async ()=>{
    try{
      const response = await axios.get("https://restcountries.com/v3.1/all?fields=name,capital,flags")
      setData(response.data)
      setSeachFilterData(response.data)
    }catch(error){
      alert("Deu pau no get")
    }
  
    }

    const seachFilter = (text) =>{
      if (text) {
        const newData = data.filter(
          function (item){
            if(item.name.common){
              const itemData = item.name.common.toUpperCase()
              const textData = text.toUpperCase() 

              return itemData.indexOf(textData) > -1
            }
            })
            setSeachFilterData(newData)
          }else{
              setSeachFilterData(data)
            }
        setSeach(text)
      }
  
  return (
    <ScrollView style={styles.containerScroll}>
      <TextInput onChangeText={(text)=> seachFilter(text)} placeholder='pesquisar' value={seach}/>
      {seachFilterData.map((p, index)=>(
        <TouchableOpacity key={index} onPress={() => navigation.navigate("Detail", { pais: p})}>
        <Image source ={{ uri: p.flags.png}} 
        style={{
        width: 80,
        height: 50
      }}/>
        <Text>{p.name.common}</Text>
        <Text>{p.capital ? p.capital[0] : "Sem capital"}</Text>
        </TouchableOpacity>
      ))}
      
    </ScrollView>
  );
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

