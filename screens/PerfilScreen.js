import React, { useCallback, useEffect, useState} from "react";
import { useFocusEffect } from "@react-navigation/native";
import { getAuth } from "firebase/auth";
import { auth } from "../fireBaseConfig";
import { ScrollView, View, Text, Touchable, TouchableOpacity} from "react-native";
import axios from "axios";


export default function PerfilScreen({navigation}){
    const [dataF, setDataF] = useState([])
   const user = auth.currentUser

    const name = user?.displayName
    const email = user?.email

    useFocusEffect(
        useCallback(()=>{
        lengthFav()
    },[])
    )
    

    const lengthFav = async () => {
        const response = await axios.get("http://192.168.3.16:3000/countryNames")
        setDataF(response.data)
        console.log(response.data)
    }
    

   return(
    <ScrollView>
        <View>
            <Text>{name}</Text>
            <Text>{email}</Text>
            <Text>Favoritos {dataF?.length}</Text>
            <TouchableOpacity onPress={()=>{navigation.navigate('Update', {name:name, emailUser:email})}}>
                <Text>Editar Perfil</Text>
            </TouchableOpacity>
        </View>
    </ScrollView>
   )
}