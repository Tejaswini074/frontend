import React, { useState } from "react";
import { View, Text, Switch, StyleSheet } from "react-native";
import ScreenHeader from "../../components/ScreenHeader"

export default function NotificationsScreen() {
  const [orders, setOrders] = useState(true);
  const [products, setProducts] = useState(true);

  return (
    <View style={styles.container}>
      <ScreenHeader />
      <Text style={styles.title}>Notifications</Text>

      <View style={styles.row}>
        <Text>Order Notifications</Text>
        <Switch value={orders} onValueChange={setOrders} />
      </View>

      <View style={styles.row}>
        <Text>Stock Alerts</Text>
        <Switch value={products} onValueChange={setProducts} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:20,backgroundColor:"#F4F7FC"},
  title:{fontSize:24,fontWeight:"700",marginBottom:20},
  row:{
    backgroundColor:"#fff",
    padding:15,
    borderRadius:12,
    marginBottom:15,
    flexDirection:"row",
    justifyContent:"space-between"
  }
});