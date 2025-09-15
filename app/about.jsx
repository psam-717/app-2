import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { Link } from "expo-router";


const About = () => {
  return (
    <View style={styles.container}>
      <Text>This is greatss</Text>
      <Text>This is greatss</Text>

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
            <Link href="/index">About page</Link>
            </View>
        </TouchableOpacity>

    </View>
  );
};

export default About;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
});
