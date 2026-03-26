import { useState } from 'react';
import { Button, View } from 'react-native';

import Screen1 from './src/screens/Screen1';
import Screen2 from './src/screens/Screen2';

export default function App() {
  const [screen, setScreen] = useState(1);

  return (
    <View style={{ flex: 1 }}>
      
      {screen === 1 ? <Screen1 /> : <Screen2 />}

      <Button
        title="Cambiar pantalla"
        onPress={() => setScreen(screen === 1 ? 2 : 1)}
      />

    </View>
  );
}