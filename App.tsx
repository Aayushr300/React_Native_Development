// App.js
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import {View,Text} from "react-native"
import DrawerNavigator from "./navigation/drawer/DrawerNavitor";

export default function App() {
  return (
    <>
    <DrawerNavigator/>
    </>
    
  );
}
