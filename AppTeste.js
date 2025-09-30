import { StatusBar } from 'expo-status-bar';
import { useState } from 'react'
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';

export default function App() {
const [input, setInput] = useState ("")
 const [result, setResult] = useState (0)

  return (
    <View style={styles.container}>
      <Text>Calculadora</Text>
      <StatusBar style="auto" />
      
<View>
          <Text style={styles.buttonText} >1</Text>
 <TouchableOpacity 
 style={styles.button} >
        </TouchableOpacity>
</View>

    </View>
  );
}



const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#fff",
      padding: 20,
      justifyContent: "center", 
    },
});