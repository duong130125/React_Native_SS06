import React from "react";
import { View, Text, SectionList, StyleSheet } from "react-native";

const DATA = [
  {
    title: "Điện thoại",
    data: ["iPhone 15", "Samsung Galaxy S23", "Xiaomi 13"],
  },
  {
    title: "Laptop",
    data: ["MacBook Pro", "Dell XPS 13", "HP Spectre x360"],
  },
  {
    title: "Máy tính bảng",
    data: ["iPad Pro", "Samsung Galaxy Tab S9", "Lenovo Tab P11"],
  },
];

const BT05 = () => {
  return (
    <View style={styles.container}>
      <SectionList
        sections={DATA}
        keyExtractor={(item, index) => item + index}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemText}>{item}</Text>
          </View>
        )}
        renderSectionHeader={({ section: { title } }) => (
          <View style={styles.header}>
            <Text style={styles.headerText}>{title}</Text>
          </View>
        )}
        ListHeaderComponent={
          <Text style={styles.mainTitle}>Danh sách sản phẩm</Text>
        }
        ListFooterComponent={
          <Text style={styles.footerText}>--- Hết danh sách ---</Text>
        }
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
  mainTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  header: {
    backgroundColor: "#f5f5f5",
    padding: 8,
    borderRadius: 5,
    marginTop: 10,
  },
  headerText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  item: {
    backgroundColor: "#fff",
    padding: 12,
    marginVertical: 5,
    borderRadius: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
  },
  itemText: {
    fontSize: 15,
  },
  footerText: {
    textAlign: "center",
    marginTop: 20,
    fontStyle: "italic",
    color: "gray",
  },
});

export default BT05;
