import { StatusBar } from "expo-status-bar";
import React from "react";
import { View } from 'react-native';
import { styles } from "./styles";
import { BatLogo } from "../../components/BatLogo";
import { BatButton } from "../../components/BatButton";

export const Home = () => {
  return (
    <View style={styles.appContainer}>

      <View style={styles.logoContainer}>
        <BatLogo />
      </View>

      <View style={styles.inputContainer}>
        <BatButton />
      </View>
      
      <StatusBar style="light" />
    </View>
  )
}

