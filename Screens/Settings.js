import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ScrollView
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { ProjectContext } from '../store/userContext';
import { GlobalStyles } from '../constants/styles';

const tempUnits = ['C', 'F'];
const categories = ["business", "entertainment", "health", "science", "sports", "technology"];

export default function Settings() {
  const { selectedCategory, toggleCategory, tempUnit, changeTempUnit } = useContext(ProjectContext);
  const navigation = useNavigation();

  const handleCategoryPress = (item) => {
    toggleCategory(item);
    navigation.navigate("Home");
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <View style={styles.unitSelectionContainer}>
        <View style={styles.headingContainer}>
          <Text style={styles.heading}>Select Temperature Unit</Text>
        </View>
        <View style={styles.unitsWrapper}>
          {tempUnits.map((unit) => {
            const selected = tempUnit === unit;
            return (
              <TouchableOpacity
                key={unit}
                style={[styles.categoryItem, selected && styles.selected]}
                activeOpacity={0.8}
                onPress={() => changeTempUnit(unit)}
              >
                <Text style={[styles.categoryText, selected && styles.selectedText]}>
                  {unit === 'C' ? '°C' : '°F'}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <View style={styles.newsCategoryContainer}>
        <View style={styles.headingContainer}>
          <Text style={styles.heading}>Select News Category</Text>
        </View>
        <FlatList
          data={categories}
          keyExtractor={(item) => item}
          renderItem={({ item }) => {
            const selected = selectedCategory === item;
            return (
              <TouchableOpacity
                style={[styles.categoryItem, selected && styles.selected]}
                activeOpacity={0.8}
                onPress={() => handleCategoryPress(item)}
              >
                <Text style={[styles.categoryText, selected && styles.selectedText]}>
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </Text>
              </TouchableOpacity>
            );
          }}
          scrollEnabled={false}
        />
      </View>
      <View style={styles.madeByContainer}>
        <Text style={styles.madeBy}>App developed by:- Shivam Mishra</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GlobalStyles.colors.primary300
  },
  scrollContent: {
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  unitSelectionContainer: {
    backgroundColor: GlobalStyles.colors.white,
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderRadius: 20,
    elevation: 7,
    marginBottom: 40,
  },
  newsCategoryContainer: {
    backgroundColor: GlobalStyles.colors.white,
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderRadius: 20,
    elevation: 7,
  },
  headingContainer: {
    marginBottom: 15,
    backgroundColor: 'red',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    elevation: 7,
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
    color: GlobalStyles.colors.white,
  },
  unitsWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  categoryItem: {
    padding: 12,
    marginVertical: 6,
    borderRadius: 8,
    backgroundColor: GlobalStyles.colors.secondary400,
    minWidth: 70,
    alignItems: 'center',
  },
  selected: {
    backgroundColor: "black",
  },
  categoryText: {
    fontSize: 16,
    color: "#333",
  },
  selectedText: {
    color: GlobalStyles.colors.white,
    fontWeight: "600",
  },
  madeByContainer: {
    backgroundColor: GlobalStyles.colors.search,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginVertical: 20,
    borderRadius: 10,
  },
  madeBy: {
    color: GlobalStyles.colors.white,
    fontSize: 12,
    fontWeight: '500',
  },
});
