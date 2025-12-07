// navigation/drawer/DrawerNavigator.js
import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';

// screens - adjust paths to where your files actually are
import Home from './screens/Home'; // or "../..../Home"
import Profile from './screens/Profile';
import Setting from './screens/Setting';
import { NavigationContainer } from '@react-navigation/native';
import { Image } from 'react-native';

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
  return (
    <NavigationContainer>
      <Drawer.Navigator screenOptions={{drawerActiveBackgroundColor:"skyblue",drawerStyle:{backgroundColor:"red"}}}>
        <Drawer.Screen
          name="Home"
          component={Home}
          options={{
            drawerIcon: ({ size, focused }) => {
              return (
                <Image
                  style={{
                    width: size,
                    height: size,
                    tintColor: focused ? 'blue' : 'black',
                  }}
                  source={require('../../src/images/home.png')}
                />
              );
            },
          }}
        />
        <Drawer.Screen
          name="Profile"
          component={Profile}
          options={{
            drawerIcon: ({ size, focused }) => {
              return (
                <Image
                  style={{
                    width: size,
                    height: size,
                    tintColor: focused ? 'blue' : 'black',
                  }}
                  source={require('../../src/images/user.png')}
                />
              );
            },
          }}
        />
        <Drawer.Screen
          name="Setting"
          component={Setting}
          options={{
            drawerIcon: ({ size, focused }) => {
              return (
                <Image
                  style={{
                    width: size,
                    height: size,
                    tintColor: focused ? 'blue' : 'black',
                  }}
                  source={require('../../src/images/setting.png')}
                />
              );
            },

           
          }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
};

export default DrawerNavigator;
