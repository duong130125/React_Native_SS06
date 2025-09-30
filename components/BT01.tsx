import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";

const employees = [
  { id: "1", name: "John Doe" },
  { id: "2", name: "Jane Smith" },
  { id: "3", name: "Samuel Johnson" },
  { id: "4", name: "Emily Davis" },
  { id: "5", name: "Michael Brown" },
  { id: "6", name: "Sarah Wilson" },
  { id: "7", name: "David Taylor" },
  { id: "8", name: "James Anderson" },
  { id: "9", name: "Mary Thomas" },
  { id: "10", name: "Robert Lee" },
];

const BT01 = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>List Employee</Text>
      <FlatList
        data={employees}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemText}>{item.name}</Text>
          </View>
        )}
        scrollEnabled={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  item: {
    backgroundColor: "#fff",
    padding: 15,
    marginVertical: 5,
    borderRadius: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
  },
  itemText: {
    fontSize: 16,
  },
});

export default BT01;
