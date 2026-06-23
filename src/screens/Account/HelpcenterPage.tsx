import ScreenHeader from "@/src/components/ScreenHeader";
import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function HelpCenterScreen() {
  return (
    <View style={styles.container}>
      <ScreenHeader />
      <Text style={styles.title}>Help Center</Text>

      <View style={styles.card}>
        <Text style={styles.heading}>Support Email</Text>
        <Text>support@picker.com</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>Phone</Text>
        <Text>+91 9876543210</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>Version</Text>
        <Text>1.0.0</Text>
      </View>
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
  },
  heading:{
    fontWeight:"700",
    marginBottom:5
  }
});