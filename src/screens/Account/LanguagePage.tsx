import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import ScreenHeader from "../../components/ScreenHeader"
export default function LanguageScreen() {
  return (
    <View style={styles.container}>
      <ScreenHeader />
      <Text style={styles.title}>Language</Text>

      <TouchableOpacity style={styles.card}>
        <Text>English</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Text>Hindi</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Text>Marathi</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:20,backgroundColor:"#F4F7FC"},
  title:{fontSize:24,fontWeight:"700",marginBottom:20},
  card:{
    backgroundColor:"#fff",
    padding:16,
    borderRadius:12,
    marginBottom:12
  }
});