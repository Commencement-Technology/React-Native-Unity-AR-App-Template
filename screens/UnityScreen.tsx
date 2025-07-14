import React, { useRef, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import UnityView from '@azesmway/react-native-unity/src/UnityView';

export default function UnityScreen() {
  const unityRef = useRef<UnityView>(null);

  useEffect(() => {
    if (unityRef.current) {
      unityRef.current.postMessage(
        'gameObject',
        'methodName',
        'message'
      );
    }
  }, []);

  return (
    <View style={styles.container}>
      <UnityView
        ref={unityRef}
        style={StyleSheet.absoluteFill}
        onUnityMessage={evt => {
          console.log('Unity → RN:', evt.nativeEvent.message);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
});
