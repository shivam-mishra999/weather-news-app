import React from 'react';
import { Image, StatusBar  } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from "./Screens/Home";
import Settings from "./Screens/Settings";
import HomeIcon from './assets/HomeIcon.png';
import SettingsIcon from './assets/SettingsIcon.png';
import {GlobalStyles} from './constants/styles';
import { UserContextProvider } from './store/userContext';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <>
      <StatusBar backgroundColor="black" barStyle="light-content" />
      
      <UserContextProvider>
        <NavigationContainer>
          <Tab.Navigator
            screenOptions={({ route }) => ({
              headerShown: false,
              tabBarStyle: {
                backgroundColor: 'black',
                height: 55,
              },
              tabBarIcon: ({ focused, size }) => {
                let iconSource;

                if (route.name === 'Home') {
                  iconSource = HomeIcon;
                } else if (route.name === 'Settings') {
                  iconSource = SettingsIcon;
                }

                return (
                  <Image
                    source={iconSource}
                    style={{
                      width: size,
                      height: size,
                      tintColor: focused ? GlobalStyles.colors.secondary300 : GlobalStyles.colors.light,
                    }}
                    resizeMode="contain"
                  />
                );
              },
              tabBarActiveTintColor: GlobalStyles.colors.secondary300,
              tabBarInactiveTintColor: GlobalStyles.colors.light,
            })}
          >
            <Tab.Screen name="Home" component={Home} />
            <Tab.Screen name="Settings" component={Settings} />
          </Tab.Navigator>
        </NavigationContainer>
      </UserContextProvider>
    </>
  );
}
