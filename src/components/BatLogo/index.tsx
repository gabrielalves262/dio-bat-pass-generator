import React from 'react';
import { Image, Text, View } from 'react-native';
import { styles } from './styles';
import logoPng from '../../../assets/bat-logo.png';

export function BatLogo() {
  return (
    <>
      <Text style={styles.title}>BAT PASS GENERATOR</Text>
      <Image 
      source={logoPng} 
      style={{
        resizeMode: 'contain',
        height: 180,
      }}
      />
    </>
  );
}