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



export default function LoginScreen({ navigation }) {


  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");


  const loadUser = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, senha);
      navigation.navigate("Home");
    } catch (error) {
      alert("Email ou senha inválido");
      console.log(error);
    }
  };


  return (
    <View style={styles.container}>


      <Text>Email</Text>


      <TextInput
        style={styles.input}
        onChangeText={setEmail}
        value={email}
      />


      <Text>Senha</Text>


      <TextInput
        style={styles.input}
        onChangeText={setSenha}
        secureTextEntry
      />


      <TouchableOpacity style={styles.button} onPress={()=> loadUser(email,senha)}>
        <Text style={{ color: '#fff' }}>Logar</Text>
      </TouchableOpacity>


      <TouchableOpacity style={styles.button} onPress={()=> navigation.navigate("Cadastro")}>
        <Text style={{ color: '#fff' }}>Cadastrar</Text>
      </TouchableOpacity>


     


    </View>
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

