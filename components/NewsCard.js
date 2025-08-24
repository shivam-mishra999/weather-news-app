import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Linking
} from "react-native";
import { GlobalStyles } from "../constants/styles";

export default function NewsCard({ article }) {

  return (
    <View style={styles.card}>
      {article.urlToImage ? (
        <Image source={{ uri: article.urlToImage }} style={styles.image} />
      ) : null}
      <View style={styles.textContainer}>
        <Text style={styles.title}>{article.title}</Text>
        {article.description ? (
          <Text style={styles.description} numberOfLines={3}>
            {article.description}
          </Text>
        ) : null}
        <TouchableOpacity onPress={() => Linking.openURL(article.url)}>
          <Text style={styles.link}>Read More</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffffff",
    borderRadius: 12,
    marginBottom: 20,
    overflow: "hidden",
    elevation: 7,
  },
  image: {
    width: "100%",
    height: 180,
  },
  textContainer: {
    padding: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: GlobalStyles.colors.textPrimary || "#000",
    marginBottom: 5,
  },
  description: {
    fontSize: 14,
    color: GlobalStyles.colors.textSecondary || "#444",
    marginBottom: 8,
  },
  link: {
    fontSize: 14,
    fontWeight: "600",
    color: "blue",
  },
});
