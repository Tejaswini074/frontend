import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import ScreenHeader from "@/src/components/ScreenHeader";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <ScreenHeader />
      
            <Text style={styles.title}>Profile</Text>
      
      <Image
        source={{ uri: "https://i.pravatar.cc/200" }}
        style={styles.avatar}
      />

      <Text style={styles.name}> Admin</Text>
      <Text style={styles.email}>admin@picker.com</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Role</Text>
        <Text style={styles.value}>Administrator</Text>

        <Text style={styles.label}>Company</Text>
        <Text style={styles.value}> E-Commerce</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:20,backgroundColor:"#F4F7FC"},
  avatar:{width:120,height:120,borderRadius:60,alignSelf:"center"},
  name:{fontSize:24,fontWeight:"700",textAlign:"center",marginTop:15},
  email:{textAlign:"center",color:"#6B7280"},
  card:{backgroundColor:"#fff",padding:20,borderRadius:16,marginTop:25},
  label:{color:"#6B7280",marginTop:10},
  value:{fontSize:16,fontWeight:"600"},
    title:{fontSize:24,fontWeight:"700",marginBottom:20},

});