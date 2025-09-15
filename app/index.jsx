import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";
import { Link } from "expo-router";

const Home = () => {
  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>Welcome home</Text>

      <View style={{ marginVertical: 25 }}>
        <Text style={{ fontSize: 15 }}>Hi there</Text>
      </View>

      <TouchableOpacity>
        <View
          style={{
            backgroundColor: "grey",
            width: 90,
            height: 60,
            borderRadius: 5,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Link href="/about">About page</Link>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
});
