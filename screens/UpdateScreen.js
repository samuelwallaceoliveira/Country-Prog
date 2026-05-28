import { updateEmail, updateProfile, verifyBeforeUpdateEmail } from "firebase/auth";
import { ScrollView, View,Text, TextInput } from "react-native";
import { auth } from "../fireBaseConfig";
import { useState } from "react";
import { TouchableOpacity } from "react-native";
import { StyleSheet } from "react-native";

export default function UpdateScreen({navigation, route}){
    const {nameUser, emailUser} = route.params
    
    const [name, setNome] = useState(nameUser || "")
    const [email,setEmail] = useState(emailUser || "")


    const editarPerfil = async ()=>{
        try{
            await updateProfile(auth.currentUser, {
                displayName : name
            })

            await verifyBeforeUpdateEmail(auth.currentUser, email)

            alert("Perfil atualizado")

        }catch(error){
            
                console.log(error)
                alert(error.message)
                
            alert("Quebrou Pai")
        }
    }
    return(
        <ScrollView>
            <View>
                <Text>Nome</Text>
                      <TextInput
                      value={name.name}
                        style={styles.input}
                        onChangeText={setNome}
                      />
                      <Text>Email</Text>
                
                
                      <TextInput
                      value={email.emailUser}
                        style={styles.input}
                        onChangeText={setEmail}
                      />

                      <TouchableOpacity onPress={editarPerfil}>
                        <Text>salvar edição</Text>
                      </TouchableOpacity>
            </View>
            
        </ScrollView>
        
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

