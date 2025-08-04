import React, { useState } from 'react';
import { Pressable, Text } from 'react-native';

import { styles } from './styles';
import { BatTextInput } from '../BatTextInput';
import generatePass from '../../services/passwordService';
import * as Clipboard from 'expo-clipboard';

export function BatButton() {
  const [pass, setPass] = useState('');

  const handleGenerateButton = () => {
    const pass = generatePass()
    setPass(pass)
  }

  const handleCopyButton = () => {
    Clipboard.setStringAsync(pass)
  }

  return (
    <>
      <BatTextInput pass={pass} />

      <Pressable
        style={styles.button}
        onPress={handleGenerateButton}
      >
        <Text style={styles.text}>GENERATE</Text>
      </Pressable>


      <Pressable
        style={styles.button}
        onPress={handleCopyButton}
      >
        <Text style={styles.text}>⚡ COPY</Text>
      </Pressable>

    </>
  );
}