import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import WeatherDetails from '../components/WeatherDetails';
import NewsDetails from '../components/NewsDetails';
import { GlobalStyles } from '../constants/styles';
import { ProjectContext } from "../store/userContext";

export default function Home() {
  const { selectedCategory, weatherType, toggleFilter, filterEnabled } = useContext(ProjectContext);

  const navigation = useNavigation();
  const scrollViewRef = useRef(null);
  const [categoryY, setCategoryY] = useState(0);

  useEffect(() => {
    if (selectedCategory && scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ y: categoryY, animated: true });
    }
  }, [selectedCategory, categoryY]);

  const handleCategoryButtonPress = (item) => {
    navigation.navigate("Settings");
  };

  return (
    <ScrollView
      ref={scrollViewRef}
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      overScrollMode='never'  
    >

      <View style={styles.headingContainer}>
        <View style={styles.weatherTextContainer}>
          <Text style={styles.text}>Weather</Text>
        </View>
        <Text style={styles.heading}>Information</Text>
      </View>

      <WeatherDetails />

      <View style={styles.newsHeadingContainer}>
        <Text style={styles.heading}>Latest</Text>
        <View style={styles.newsTextContainer}>
          <Text style={styles.text}>News</Text>
        </View>
      </View>

      <View style={styles.filterContainer}>
        <Text style={styles.filterText}>Filter News based on Temperature: </Text>
        <TouchableOpacity style={styles.filterBtn} onPress={toggleFilter}>
          <Text style={styles.btnText}>{filterEnabled ? "Remove Filter" : "Filter"}</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.weatherTypeText}>
        {`Weather Type: ${weatherType ? weatherType.toUpperCase() : "-"}`}
      </Text>

      <TouchableOpacity
        style={styles.categoryContainer}
        onLayout={(event) => {
          const layout = event.nativeEvent.layout;
          setCategoryY(layout.y);
        }}
        activeOpacity={0.8}
        onPress={handleCategoryButtonPress}
      >
        <Text style={styles.categoryHeading}>
          Category :- 
          {selectedCategory ?
            selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1) : 
            `${" "}All`
          }
        </Text>
      </TouchableOpacity>

      <NewsDetails />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GlobalStyles.colors.light
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20
  },
  headingContainer: {
    width: '100%',
    height: 70,
    alignSelf: 'center',
    backgroundColor: 'black',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  newsHeadingContainer: {
    marginVertical: 30,
    width: '90%',
    height: 80,
    alignSelf: 'center',
    backgroundColor: 'black',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  heading: {
    color: GlobalStyles.colors.white,
    fontSize: 22,
    fontWeight: '700'
  },
  newsTextContainer: {
    backgroundColor: 'red',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  weatherTextContainer: {
    backgroundColor: '#1e59efff',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 5,
  },
  text: {
    color: GlobalStyles.colors.white,
    fontSize: 22,
    fontWeight: '700'
  },
  filterContainer: {
    width: '90%',
    backgroundColor: GlobalStyles.colors.white,
    padding: 20,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 20,
    elevation: 7,
    borderRadius: 20,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: GlobalStyles.colors.primary200,
  },
  filterBtn: {
    marginTop: 5,
    paddingVertical: 5,
    paddingHorizontal: 10,
    backgroundColor: 'blue',
    borderRadius: 5,
  },
  btnText: {
    fontSize: 15,
    fontWeight: '700',
    color: GlobalStyles.colors.white,
  },
  weatherTypeText: {
    fontSize: 16,
    fontWeight: '700',
    color: 'black',
    alignSelf: 'center',
    marginBottom: 30,
  },
  categoryContainer: {
    backgroundColor: GlobalStyles.colors.search,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    width: '65%',
    paddingVertical: 15,
    paddingHorizontal: 2,
    borderRadius: 10,
    marginBottom: 20,
  },
  categoryHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: GlobalStyles.colors.white,
  },
});
