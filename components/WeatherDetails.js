import React, { useEffect, useState, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  FlatList,
  Image,
  PermissionsAndroid,
  ImageBackground,
} from 'react-native';
import { ProjectContext } from '../store/userContext';
import Geolocation from 'react-native-geolocation-service';
import { fetchWeatherForecast } from '../api/weather';
import WeatherCard from './WeatherCard';
import CloudImage from '../assets/CloudImage.jpg';
import HumidityIcon from '../assets/HumidityIcon.png';
import WindIcon from '../assets/WindIcon.jpg';
import UvIcon from '../assets/UvIcon.png';
import { GlobalStyles } from '../constants/styles';

export default function WeatherDetails() {
  const [loading, setLoading] = useState(true);
  const [forecast, setForecast] = useState(null);

  const { tempUnit, setWeatherType  } = useContext(ProjectContext);

  useEffect(() => {
    getLocationAndWeather();
  }, []);

  useEffect(() => {
    if (forecast?.current) {
      const temp = forecast.current.temp_c;
      if (temp > 30) setWeatherType("hot");
      else if (temp < 10) setWeatherType("cold");
      else setWeatherType("cool");
    }
  }, [forecast]);

  const getLocationAndWeather = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
      );

      if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
        setLoading(false);
        return;
      }

      Geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            console.log('coords: ', latitude, longitude);

            const data = await fetchWeatherForecast({
              cityName: `${latitude},${longitude}`,
              days: 5,
            });
            console.log('data: ', data);
            setForecast(data);
          } catch (err) {
            console.log('weather fetch error: ', err);
          } finally {
            setLoading(false);
          }
        },
        (err) => {
          console.log('location error: ', err);
          setLoading(false);
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
      );
    } catch (e) {
      console.log('permission error: ', e);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <ActivityIndicator style={{ marginTop: 30 }} size="large" color="blue" />
    );
  }

  return (
    <ImageBackground source={CloudImage} style={styles.background} resizeMode="cover">
      <View style={styles.container}>
        <View style={styles.locationContainer}>
          <Text style={styles.location}>
            {forecast.location.name}, {forecast.location.region}
          </Text>
        </View>

        <View style={styles.currentContainer}>
          <View style={styles.iconContainer}>
            <Image
              source={{ uri: 'https:' + forecast.current.condition.icon }}
              style={styles.icon}
            />
          </View>
          <View style={styles.tempContainer}>
            <Text style={styles.temp}>
              {tempUnit === 'C' ? forecast.current.temp_c : forecast.current.temp_f}°{tempUnit}
            </Text>
          </View>
          <Text style={styles.condition}>{forecast.current.condition.text}</Text>
           <View style={styles.extraInfoContainer}>
            <View style={styles.extraInfoItem}>
              <Image source={HumidityIcon} style={styles.extraIcon} />
              <Text style={styles.extraLabel}>Humidity</Text>
              <Text style={styles.extraValue}>{forecast.current.humidity}%</Text>
            </View>
            <View style={styles.extraInfoItem}>
              <Image source={WindIcon} style={styles.extraIcon} />
              <Text style={styles.extraLabel}>Wind</Text>
              <Text style={styles.extraValue}>{forecast.current.wind_kph} km/h</Text>
            </View>
            <View style={styles.extraInfoItem}>
              <Image source={UvIcon} style={styles.extraIcon} />
              <Text style={styles.extraLabel}>UV Index</Text>
              <Text style={styles.extraValue}>{forecast.current.uv}</Text>
            </View>
          </View>
        </View>

        <View style={styles.forecastWrapper}>
          <View style={styles.forecastHeadingContainer}>
            <Text style={styles.forecastHeading}>Weather Forecast:</Text>
          </View>
          <FlatList
            horizontal
            data={forecast.forecast.forecastday}
            keyExtractor={(item) => item.date}
            renderItem={({ item }) => <WeatherCard item={item} />}
            showsHorizontalScrollIndicator={false}
          />
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    width: '100%',
    borderBottomWidth: 2,
  },
  container: {
    alignItems: 'center',
    paddingTop: 20,
  },
  locationContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  location: {
    fontSize: 22,
    fontWeight: '700',
    color: GlobalStyles.colors.white,
  },
  currentContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  iconContainer: {
    width: 100,
    height: 100,
  },
  icon: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  tempContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    paddingHorizontal: 20,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 10,
  },
  temp: {
    fontSize: 28,
    fontWeight: '900',
    color: GlobalStyles.colors.white,
  },
  condition: {
    fontSize: 14,
    fontWeight: '700',
    color: GlobalStyles.colors.textSecondary2s,
  },
  forecastWrapper: {
    width: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    paddingVertical: 20,

  },
  forecastHeadingContainer: {
    marginBottom: 15,
  },
  forecastHeading: {
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
    color: GlobalStyles.colors.white,
  },
  extraInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 15,
    width: '90%',
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  extraInfoItem: {
    alignItems: 'center',
  },
  extraIcon: {
    width: 25,
    height: 25,
  },
  extraLabel: {
    fontSize: 16,
    color: 'black',
    fontWeight: '700',
  },
  extraValue: {
    fontSize: 16,
    fontWeight: '700',
    color: GlobalStyles.colors.white,
  },
});
