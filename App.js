import React from 'react';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './screens/LoginScreen';
import CadastroScreen from './screens/CadastroScreen';
import DetailScreen from './screens/DetailScreen';
import PaisesScreen from './screens/PaisesScreen'
import FavoritosScreen from './screens/FavoritosScreen'
import PerfilScreen from './screens/PerfilScreen';
import UpdateScreen from './screens/UpdateScreen';
import { StyleSheet } from 'react-native';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { Ionicons } from '@expo/vector-icons';


const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function BottomRoutes(){

  return(

       <Tab.Navigator

      screenOptions={{

        headerShown: false,

        tabBarActiveTintColor: '#2563eb',

        tabBarInactiveTintColor: 'gray',

        tabBarStyle: {

          height: 60,

          paddingBottom: 5,

          paddingTop: 5

        }

      }}

    >

      <Tab.Screen
        name="Inicio"
        component={PaisesScreen}

        options={{
          tabBarIcon: ({color, size}) => (

            <Ionicons
              name="home-outline"
              size={size}
              color={color}
            />

          )
        }}
      />

      <Tab.Screen
        name="Favoritos"
        component={FavoritosScreen}

        options={{
          tabBarIcon: ({color, size}) => (

            <Ionicons
              name="heart"
              size={size}
              color={color}
            />

          )
        }}
      />

      <Tab.Screen
        name="Perfil"
        component={PerfilScreen}

        options={{
          tabBarIcon: ({color, size}) => (

            <Ionicons
              name="person-outline"
              size={size}
              color={color}
            />

          )
        }}
      />

      </Tab.Navigator>
)}


export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerTitleAlign: 'center' }}
        />


        <Stack.Screen
          name="Home"
          component={BottomRoutes}
          options={{ headerTitleAlign: 'center' }}
        />


        <Stack.Screen
          name="Cadastro"
          component={CadastroScreen}
          options={{ headerTitleAlign: 'center'}}
        />

        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={{ headerTitleAlign: 'center' }}
        />


      
        <Stack.Screen
          name="Update"
          component={UpdateScreen}
          options={{ headerTitleAlign: 'center' }}
        />
      

      </Stack.Navigator>
    </NavigationContainer>
  );
}


