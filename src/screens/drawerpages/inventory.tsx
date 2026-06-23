import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ScreenHeader from "../../components/ScreenHeader";
export default function InventoryScreen() {
  return (
    <ScrollView style={styles.container}>
        <ScreenHeader/>
      <Text style={styles.title}>Inventory</Text>

      <View style={styles.card}>
        <Ionicons name="cube-outline" size={30} color="#2563EB" />
        <Text style={styles.number}>320</Text>
        <Text style={styles.label}>Total Products</Text>
      </View>

      <View style={styles.card}>
        <Ionicons name="warning-outline" size={30} color="#F59E0B" />
        <Text style={styles.number}>12</Text>
        <Text style={styles.label}>Low Stock Products</Text>
      </View>

      <View style={styles.card}>
        <Ionicons name="close-circle-outline" size={30} color="#EF4444" />
        <Text style={styles.number}>4</Text>
        <Text style={styles.label}>Out Of Stock</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:20,backgroundColor:"#F4F7FC"},
  title:{fontSize:28,fontWeight:"700",marginBottom:20},
  card:{
    backgroundColor:"#fff",
    borderRadius:16,
    padding:20,
    alignItems:"center",
    marginBottom:15,
  },
  number:{fontSize:30,fontWeight:"700",marginTop:10},
  label:{color:"#64748B",marginTop:5}
});