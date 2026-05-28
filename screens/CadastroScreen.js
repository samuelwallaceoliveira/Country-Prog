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
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../fireBaseConfig';
import { ScrollView } from 'react-native-web';


export default function CadastroScreen({ navigation }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");


  const saveData = async (nome,email,senha) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, senha);

      await updateProfile(userCredential.user, {displayName:nome})
      navigation.navigate("Login");
    } catch (error) {
      alert("Insira no mínimo 6 digitos na senha");
      console.log(error);
    }
  };


  return (
    <View style={styles.container}>


      <Text>Nome</Text>
      <TextInput
        style={styles.input}
        onChangeText={setNome}
      />
      <Text>Email</Text>


      <TextInput
        style={styles.input}
        onChangeText={setEmail}
      />


     
      <Text>Senha</Text>


      <TextInput
        style={styles.input}
        onChangeText={setSenha}
        secureTextEntry
      />


      <Text>Confimar Senha</Text>


      <TextInput
        style={styles.input}
        secureTextEntry
      />


      <TouchableOpacity style={styles.button} onPress={()=> saveData(nome,email,senha)}>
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

