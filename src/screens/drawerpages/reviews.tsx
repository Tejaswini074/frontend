import React from "react";
import { ScrollView, View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ScreenHeader from "@/src/components/ScreenHeader";

export default function ReviewsScreen() {
  return (
    <ScrollView style={styles.container}>
                <ScreenHeader/>
        
      <Text style={styles.title}>Customer Reviews</Text>

      <View style={styles.card}>
        <View style={styles.row}>
          <Ionicons name="star" size={20} color="#F59E0B" />
          <Ionicons name="star" size={20} color="#F59E0B" />
          <Ionicons name="star" size={20} color="#F59E0B" />
          <Ionicons name="star" size={20} color="#F59E0B" />
          <Ionicons name="star" size={20} color="#F59E0B" />
        </View>

        <Text style={styles.product}>iPhone 15</Text>
        <Text>Excellent product and fast delivery.</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <Ionicons name="star" size={20} color="#F59E0B" />
          <Ionicons name="star" size={20} color="#F59E0B" />
          <Ionicons name="star" size={20} color="#F59E0B" />
          <Ionicons name="star" size={20} color="#F59E0B" />
        </View>

        <Text style={styles.product}>OnePlus 13</Text>
        <Text>Good quality and value for money.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:20,backgroundColor:"#F4F7FC"},
  title:{fontSize:28,fontWeight:"700",marginBottom:20},
  card:{
    backgroundColor:"#fff",
    padding:16,
    borderRadius:16,
    marginBottom:12,
  },
  row:{flexDirection:"row"},
  product:{
    fontSize:18,
    fontWeight:"700",
    marginVertical:10,
  }
});