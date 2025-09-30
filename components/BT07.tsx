import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

const initialProducts = [
  {
    id: "1",
    name: "iPhone 13",
    price: "$799",
    desc: "Điện thoại Apple iPhone 13.",
  },
  {
    id: "2",
    name: "Samsung Galaxy S21",
    price: "$699",
    desc: "Điện thoại Samsung Galaxy S21.",
  },
  {
    id: "3",
    name: "MacBook Pro",
    price: "$1299",
    desc: "Máy tính xách tay MacBook Pro.",
  },
  {
    id: "4",
    name: "Dell XPS 13",
    price: "$1099",
    desc: "Laptop Dell XPS 13 hiệu năng cao.",
  },
];

const moreProducts = [
  {
    id: "5",
    name: "iPad Pro",
    price: "$999",
    desc: "Máy tính bảng Apple iPad Pro.",
  },
  {
    id: "6",
    name: "Sony WH-1000XM4",
    price: "$349",
    desc: "Tai nghe chống ồn Sony.",
  },
  {
    id: "7",
    name: "Apple Watch Series 7",
    price: "$399",
    desc: "Đồng hồ thông minh Apple.",
  },
  {
    id: "8",
    name: "Google Pixel 6",
    price: "$599",
    desc: "Điện thoại Google Pixel 6.",
  },
  {
    id: "9",
    name: "HP Spectre x360",
    price: "$1249",
    desc: "Laptop HP Spectre x360.",
  },
];

export default function BT07() {
  const [products, setProducts] = useState(initialProducts);
  const [loading, setLoading] = useState(false);
  const [allLoaded, setAllLoaded] = useState(false);

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Danh sách sản phẩm</Text>
      <Text style={styles.headerSub}>Số lượng sản phẩm: {products.length}</Text>
    </View>
  );

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.price}>{item.price}</Text>
      <Text style={styles.desc}>{item.desc}</Text>
    </View>
  );

  const renderFooter = () => {
    if (!loading) return null;
    return (
      <View style={{ padding: 10 }}>
        <ActivityIndicator size="small" color="green" />
        <Text style={{ textAlign: "center", marginTop: 5 }}>
          Đang tải thêm...
        </Text>
      </View>
    );
  };

  const loadMore = () => {
    if (loading || allLoaded) return;

    setLoading(true);
    setTimeout(() => {
      if (moreProducts.length > 0) {
        setProducts([...products, ...moreProducts]);
        setAllLoaded(true);
      }
      setLoading(false);
    }, 1500);
  };

  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      ListHeaderComponent={renderHeader}
      ListFooterComponent={renderFooter}
      onEndReached={loadMore}
      onEndReachedThreshold={0.5}
      contentContainerStyle={{ padding: 10 }}
    />
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "green",
    padding: 12,
    borderRadius: 6,
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
  headerSub: {
    fontSize: 14,
    color: "#fff",
    marginTop: 5,
  },
  card: {
    backgroundColor: "#fff",
    padding: 12,
    marginBottom: 10,
    borderRadius: 6,
    elevation: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
  price: {
    fontSize: 14,
    color: "green",
    marginVertical: 4,
  },
  desc: {
    fontSize: 12,
    color: "#555",
  },
});
