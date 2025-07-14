import React from 'react';
import { View, Button, StyleSheet } from 'react-native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../App';

type HomeNavProp = StackNavigationProp<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: { navigation: HomeNavProp }) {
  return (
    <View style={styles.container}>
      <Button
        title="Go to Unity"
        onPress={() => navigation.navigate('Unity')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
