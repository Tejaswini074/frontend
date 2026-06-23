import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import ScreenHeader from "../../components/ScreenHeader"

export default function SecurityScreen() {
  const [password, setPassword] = useState("");

  return (
    <View style={styles.container}>
      <ScreenHeader />
      <Text style={styles.title}>Security Settings</Text>

      <TextInput
        placeholder="New Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Update Password</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:20,backgroundColor:"#F4F7FC"},
  title:{fontSize:24,fontWeight:"700",marginBottom:20},
  input:{backgroundColor:"#fff",padding:15,borderRadius:12},
  button:{backgroundColor:"#2563EB",padding:15,borderRadius:12,marginTop:20},
  buttonText:{color:"#fff",textAlign:"center",fontWeight:"700"}
});