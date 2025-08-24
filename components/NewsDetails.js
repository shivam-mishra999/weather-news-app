import React, { useEffect, useState, useContext } from "react";
import { View, Text, StyleSheet, ActivityIndicator, FlatList } from "react-native";
import { fetchTopHeadlines } from "../api/news";
import NewsCard from "../components/NewsCard";
import { ProjectContext } from "../store/userContext";

export default function NewsDetails() {
  const [loading, setLoading] = useState(true);
  const [articles, setArticles] = useState([]);
  const [error, setError] = useState(null);

  const { selectedCategory, weatherType, filterEnabled  } = useContext(ProjectContext);

  const depressingKeywords = ["death","crisis","loss","tragedy","decline","unemployment","disease","conflict"];
  const fearKeywords = ["terror","attack","fear","risk","danger","threat","war","scandal"];
  const happinessKeywords = ["win","success","growth","happy","celebrate","joy","award","achievement"];

  function filterArticles(articles, weatherType) {
    let keywords = [];
    if (weatherType === "cold") keywords = depressingKeywords;
    else if (weatherType === "hot") keywords = fearKeywords;
    else if (weatherType === "cool") keywords = happinessKeywords;

    return articles.filter(article =>
      keywords.some(kw =>
        (article.title && article.title.toLowerCase().includes(kw)) ||
        (article.description && article.description.toLowerCase().includes(kw))
      )
    );
  }


  useEffect(() => {
    loadNews();
  }, [selectedCategory, weatherType, filterEnabled]);

  const loadNews = async () => {
    try {
      setLoading(true);
      const data = await fetchTopHeadlines({ country: "us", category: selectedCategory });
      if (data && data.articles) {
        let result = data.articles;
        if (filterEnabled && weatherType) {
          result = filterArticles(result, weatherType);
        }
        setArticles(result);
      } else {
        setError("No news available.");
      }
    } catch (err) {
      setError("Failed to fetch news.");
      console.log("news fetch error: ", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <ActivityIndicator style={{ marginTop: 30 }} size="large" color="blue" />;
  }

  if (!loading && articles.length === 0) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>
          {filterEnabled 
            ? "No news matched the filter for current weather." 
            : "No news available."}
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={articles}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item }) => <NewsCard article={item} />}
      contentContainerStyle={{ padding: 20 }}
      scrollEnabled={false} 
    />
  );
}

const styles = StyleSheet.create({
  errorContainer: {
    alignItems: "center",
    marginTop: 10,
  },
  errorText: {
    fontSize: 16,
    color: "red",
  },
});
