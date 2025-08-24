import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image
} from 'react-native';
import { ProjectContext } from '../store/userContext';

const formatDate = (dateString) => {
  const date = new Date(dateString);
  const options = { day: 'numeric', month: 'long', year: 'numeric' };
  return date.toLocaleDateString('en-GB', options);
};

export default function WeatherCard({ item }) {
  const { tempUnit } = useContext(ProjectContext);

  const temp = tempUnit === 'F' 
    ? Math.round((item.day.avgtemp_c * 9) / 5 + 32)
    : item.day.avgtemp_c;

  return (
    <View style={styles.forecastItem}>
      <Text style={styles.date}>{formatDate(item.date)}</Text>
      <Image
        source={{ uri: 'https:' + item.day.condition.icon }}
        style={styles.forecastIcon}
      />
      <Text style={styles.forecastTemp}>
        {temp}°{tempUnit}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  forecastItem: {
    width: 150,
    height: 170,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
    backgroundColor: '#effbfbff',
    padding: 10,
    borderRadius: 20,
  },
  forecastIcon: {
    width: 80,
    height: 80,
    marginVertical: 5,
  },
  forecastTemp: {
    fontSize: 18,
    fontWeight: '700',
  },
  date: {
    fontSize: 14,
    fontWeight: '700',
    color: 'black',
  },
});
